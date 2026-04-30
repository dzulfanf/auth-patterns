"use server";

// TODO: DB persistence — create this table in Supabase before production use:
//
// create table passkeys (
//   id               uuid primary key default gen_random_uuid(),
//   user_id          uuid references auth.users not null,
//   credential_id    text unique not null,
//   public_key       text not null,        -- base64url encoded
//   counter          bigint not null default 0,
//   device_type      text,                 -- 'singleDevice' | 'multiDevice'
//   backed_up        boolean not null default false,
//   transports       text[],
//   created_at       timestamptz default now()
// );

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
} from "@simplewebauthn/server";
import type { RegistrationResponseJSON } from "@simplewebauthn/server";

const RP_NAME = process.env.NEXT_PUBLIC_RP_NAME ?? "Auth Patterns";
const RP_ID = process.env.NEXT_PUBLIC_RP_ID ?? "localhost";
const ORIGIN = process.env.NEXT_PUBLIC_ORIGIN ?? "http://localhost:3000";
const CHALLENGE_COOKIE = "webauthn_challenge";

async function setChallengeCookie(challenge: string) {
  const cookieStore = await cookies();
  cookieStore.set(CHALLENGE_COOKIE, challenge, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60,
    path: "/",
  });
}

export async function getRegistrationOptions(email: string) {
  const options = await generateRegistrationOptions({
    rpName: RP_NAME,
    rpID: RP_ID,
    userName: email,
    userDisplayName: email,
    attestationType: "none",
    authenticatorSelection: {
      residentKey: "preferred",
      userVerification: "preferred",
    },
  });

  await setChallengeCookie(options.challenge);
  return options;
}

export async function verifyRegistration(
  response: RegistrationResponseJSON
): Promise<{ error: string } | never> {
  const cookieStore = await cookies();
  const challenge = cookieStore.get(CHALLENGE_COOKIE)?.value;

  if (!challenge) return { error: "Challenge expired — please try again." };

  let verified = false;
  try {
    const result = await verifyRegistrationResponse({
      response,
      expectedChallenge: challenge,
      expectedOrigin: ORIGIN,
      expectedRPID: RP_ID,
      requireUserVerification: false,
    });

    if (!result.verified || !result.registrationInfo) {
      return { error: "Verification failed." };
    }

    // TODO: Persist to DB
    // const {
    //   credential: { id: credentialID, publicKey, counter },
    //   credentialDeviceType,
    //   credentialBackedUp,
    // } = result.registrationInfo;
    //
    // const supabase = await createClient();
    // await supabase.from("passkeys").insert({
    //   user_id: <authenticated user id>,
    //   credential_id: credentialID,
    //   public_key: Buffer.from(publicKey).toString("base64url"),
    //   counter,
    //   device_type: credentialDeviceType,
    //   backed_up: credentialBackedUp,
    //   transports: response.response.transports ?? [],
    // });

    cookieStore.delete(CHALLENGE_COOKIE);
    verified = true;
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Verification failed." };
  }

  if (verified) redirect("/?success=1");
}

export async function getAuthenticationOptions() {
  const options = await generateAuthenticationOptions({
    rpID: RP_ID,
    userVerification: "preferred",
    // TODO: fetch allowCredentials from DB by email/user lookup:
    // allowCredentials: storedCredentials.map((c) => ({
    //   id: c.credential_id,
    //   transports: c.transports,
    // })),
  });

  await setChallengeCookie(options.challenge);
  return options;
}

// TODO: Add verifyAuthentication(response: AuthenticationResponseJSON) once
// passkeys table exists — needs credential public key + counter from DB to
// call verifyAuthenticationResponse().
