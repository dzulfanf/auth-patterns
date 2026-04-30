import Link from "next/link";
import { DocsNav } from "./docs-nav";
import { CollapsibleCode } from "./collapsible-code";

// ── Section anchors ────────────────────────────────────────────────────────

const SECTIONS = [
  { id: "email-password", label: "Email + Password" },
  { id: "otp", label: "Email OTP" },
  { id: "2fa", label: "2FA / TOTP" },
  { id: "magic-link", label: "Magic Link" },
  { id: "passkey", label: "Passkey" },
  { id: "social", label: "Social OAuth" },
  { id: "passcode", label: "Passcode" },
];

// ── Code snippets ──────────────────────────────────────────────────────────

const CODE_ZOD_SCHEMA = `// lib/schemas.ts
export const emailPasswordSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});`;

const CODE_USE_ACTION_STATE = `// app/(auth)/email-password/page.tsx
const [state, action, isPending] = useActionState<ActionState, FormData>(
  signIn,
  null
);
// state.error   — error message to display
// state.fields  — preserve email value on validation failure
// isPending     — loading state for the submit button`;

const CODE_SIGN_IN = `// app/(auth)/email-password/actions.ts
export async function signIn(_prev: ActionState, formData: FormData) {
  const parsed = emailPasswordSchema.safeParse({
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  });
  if (!parsed.success) {
    const { fieldErrors } = parsed.error.flatten();
    return { error: fieldErrors.email?.[0] ?? fieldErrors.password?.[0] };
  }
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });
  if (error) return { error: error.message };
  redirect("/?success=1");
}`;

const CODE_SIGN_UP = `// app/(auth)/email-password/actions.ts
export async function signUp(_prev: ActionState, formData: FormData) {
  // ... validate with emailPasswordSchema ...
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: { emailRedirectTo: origin + "/auth/callback" },
  });
  if (error) return { error: error.message };
  // Email confirmation disabled → session returned immediately
  if (data.session) redirect("/?success=1");
  // Email confirmation required → show success message
  return { success: "We sent a confirmation link. Check your inbox." };
}`;

const CODE_REQUEST_OTP = `// app/(auth)/otp/actions.ts
export async function requestOtp(_prev, formData) {
  const parsed = emailOnlySchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { error: "Invalid email." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: { shouldCreateUser: true },
  });
  if (error) return { error: error.message };
  return { ok: true, email: parsed.data.email };
}`;

const CODE_VERIFY_OTP = `// app/(auth)/otp/actions.ts
export async function verifyOtp(_prev, formData) {
  const code = (formData.get("code") as string)?.replace(/\\D/g, "");
  if (!code || code.length !== 8) return { error: "Code must be 8 digits." };

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({
    email: formData.get("email") as string,
    token: code,
    type: "email",
  });
  if (error) return { error: error.message };
  redirect("/?success=1");
}`;

const CODE_ENROLL_TOTP = `// app/(auth)/2fa/actions.ts
export async function enrollTotp(): Promise<EnrollState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "You must be signed in before enrolling 2FA." };

  // Unenroll all existing TOTP factors first (clean slate)
  const { data: existing } = await supabase.auth.mfa.listFactors();
  for (const f of existing?.all?.filter(f => f.factor_type === "totp") ?? []) {
    await supabase.auth.mfa.unenroll({ factorId: f.id });
  }

  const { data, error } = await supabase.auth.mfa.enroll({
    factorType: "totp",
    friendlyName: "totp-" + Date.now(),
  });
  if (error) return { error: error.message };
  return { ok: true, factorId: data.id, qr: data.totp.qr_code, secret: data.totp.secret };
}`;

const CODE_ACTIVATE_TOTP = `// app/(auth)/2fa/actions.ts
export async function activateTotp(factorId: string, code: string) {
  const supabase = await createClient();
  const { data: challenge, error: challengeError } =
    await supabase.auth.mfa.challenge({ factorId });
  if (challengeError) return { error: challengeError.message };

  const { error } = await supabase.auth.mfa.verify({
    factorId,
    challengeId: challenge.id,
    code,
  });
  if (error) return { error: error.message };
  return { ok: true };
}`;

const CODE_LOGIN_TOTP = `// app/(auth)/2fa/actions.ts
export async function loginWithTotp(factorId: string, code: string) {
  const supabase = await createClient();
  // Same challenge + verify pattern as activateTotp
  const { data: challenge } = await supabase.auth.mfa.challenge({ factorId });
  const { error } = await supabase.auth.mfa.verify({
    factorId,
    challengeId: challenge.id,
    code,
  });
  if (error) return { error: error.message };
  redirect("/?success=1");
}`;

const CODE_MAGIC_LINK = `// app/(auth)/magic-link/actions.ts
export async function sendMagicLink(_prev, formData) {
  const parsed = emailOnlySchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { error: "Invalid email." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: {
      emailRedirectTo: process.env.NEXT_PUBLIC_ORIGIN + "/auth/callback",
      shouldCreateUser: true,
    },
  });
  if (error) return { error: error.message };
  return { ok: true, email: parsed.data.email };
}`;

const CODE_CALLBACK = `// app/auth/callback/route.ts
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(origin + "/?success=1");
  }

  return NextResponse.redirect(origin + "/error");
}`;

const CODE_GET_REG_OPTIONS = `// app/(auth)/passkey/actions.ts
export async function getRegistrationOptions(email: string) {
  const options = await generateRegistrationOptions({
    rpName: RP_NAME,
    rpID: RP_ID,
    userName: email,
    attestationType: "none",
    excludeCredentials: existing?.map(c => ({
      id: c.credential_id,
      transports: c.transports ?? [],
    })) ?? [],
    authenticatorSelection: {
      residentKey: "preferred",
      userVerification: "preferred",
    },
  });
  // Store challenge in httpOnly cookie (60s TTL)
  cookieStore.set("webauthn_challenge", options.challenge, {
    httpOnly: true, secure: true, sameSite: "strict", maxAge: 60,
  });
  return options; // sent to browser for startRegistration()
}`;

const CODE_VERIFY_REG = `// app/(auth)/passkey/actions.ts
export async function verifyRegistration(response: RegistrationResponseJSON) {
  const challenge = cookieStore.get("webauthn_challenge")?.value;
  if (!challenge) return { error: "Challenge expired — please try again." };

  const result = await verifyRegistrationResponse({
    response,
    expectedChallenge: challenge,
    expectedOrigin: ORIGIN,
    expectedRPID: RP_ID,
    requireUserVerification: false,
  });
  const { credential: { id, publicKey, counter } } = result.registrationInfo;

  await supabase.from("passkeys").insert({
    email,
    credential_id: id,
    public_key: Buffer.from(publicKey).toString("base64url"),
    counter,
    device_type: credentialDeviceType,
    backed_up: credentialBackedUp,
    transports: response.response.transports ?? [],
  });
  redirect("/?success=1");
}`;

const CODE_GET_AUTH_OPTIONS = `// app/(auth)/passkey/actions.ts
export async function getAuthenticationOptions() {
  // Discoverable credential flow — no allowCredentials needed.
  // The browser automatically shows all passkeys registered for this rpID.
  const options = await generateAuthenticationOptions({
    rpID: RP_ID,
    userVerification: "preferred",
  });
  await setChallengeCookie(options.challenge); // httpOnly, maxAge: 60s
  return options;
}`;

const CODE_VERIFY_AUTH = `// app/(auth)/passkey/actions.ts
export async function verifyAuthentication(response: AuthenticationResponseJSON) {
  const challenge = cookieStore.get("webauthn_challenge")?.value;
  if (!challenge) return { error: "Challenge expired — please try again." };

  const { data: passkey } = await supabase
    .from("passkeys")
    .select("*")
    .eq("credential_id", response.id)
    .single();
  if (!passkey) return { error: "Passkey not found for this account." };

  const result = await verifyAuthenticationResponse({
    response,
    expectedChallenge: challenge,
    expectedOrigin: ORIGIN,
    expectedRPID: RP_ID,
    credential: {
      id: passkey.credential_id,
      publicKey: new Uint8Array(Buffer.from(passkey.public_key, "base64url")),
      counter: passkey.counter,
    },
  });
  // Update counter after each auth to prevent replay attacks
  await supabase.from("passkeys")
    .update({ counter: result.authenticationInfo.newCounter })
    .eq("credential_id", response.id);
  redirect("/?success=1");
}`;

const CODE_SOCIAL = `// app/(auth)/social/actions.ts
export async function signInWithProvider(provider: Provider) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: process.env.NEXT_PUBLIC_ORIGIN + "/auth/callback",
    },
  });
  if (error) return { error: error.message };
  if (!data.url) return { error: "No redirect URL returned from provider." };
  redirect(data.url); // NEXT_REDIRECT → browser navigates to OAuth page
}`;

const CODE_PASSCODE = `// app/(auth)/passcode/page.tsx
const CORRECT = "123456"; // demo only — hardcoded PIN

function verify(value: string) {
  setVerifying(true);
  setTimeout(() => {
    if (value === CORRECT) {
      router.push("/?success=1");
    } else {
      setError(true);
      setVerifying(false);
      setCode("");
    }
  }, 600); // 600ms simulates a network round-trip
}

// Auto-submit when 6 digits entered (via OtpInput onComplete)
<OtpInput
  value={code}
  onComplete={verify}
  mask             // shows bullet dots
  variant="underline"
/>`;

// ── UI helpers ─────────────────────────────────────────────────────────────

function Badge({ variant }: { variant: "client" | "server" | "database" }) {
  const styles = {
    client: "bg-accent-soft text-accent-hi",
    server: "bg-success/10 text-success",
    database: "bg-danger/10 text-danger",
  };
  const labels = { client: "Client", server: "Server", database: "Database" };
  return (
    <span
      className={`inline-block rounded-md px-2 py-0.5 font-mono text-[10px] ${styles[variant]}`}
    >
      {labels[variant]}
    </span>
  );
}

interface StepItemProps {
  num: number | string;
  badge?: "client" | "server" | "database";
  title: string;
  desc: string;
  code?: string;
}

// Used inside PathCard (no outer card border — spacing only)
function StepItem({ num, badge, title, desc, code }: StepItemProps) {
  return (
    <div className="flex gap-3">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white">
        {num}
      </div>
      <div className="min-w-0 flex-1 pt-0.5">
        {badge && (
          <div className="mb-1">
            <Badge variant={badge} />
          </div>
        )}
        <p className="text-sm font-semibold text-fg">{title}</p>
        <p className="mt-0.5 text-xs text-fg-muted">{desc}</p>
        {code && <CollapsibleCode code={code} />}
      </div>
    </div>
  );
}

// Used in sequential sections — each step is its own bordered card
function StepCard(props: StepItemProps) {
  return (
    <div className="rounded-xl border border-border bg-bg-soft p-4">
      <StepItem {...props} />
    </div>
  );
}

interface PathCardProps {
  title: string;
  badge: "client" | "server" | "database";
  steps: StepItemProps[];
}

function PathCard({ title, badge, steps }: PathCardProps) {
  return (
    <div className="rounded-xl border border-border bg-bg-soft p-5">
      <div className="mb-4 flex items-center gap-2">
        <p className="text-sm font-semibold text-fg">{title}</p>
        <Badge variant={badge} />
      </div>
      <div className="flex flex-col gap-3">
        {steps.map((step, i) => (
          <StepItem key={i} {...step} />
        ))}
      </div>
    </div>
  );
}

function InfoNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 rounded-lg border border-border bg-bg-soft px-4 py-3">
      <svg
        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
        />
      </svg>
      <p className="text-xs leading-relaxed text-fg-muted">{children}</p>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────

export default function DocumentationPage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">

      {/* Sticky nav */}
      <header
        className="sticky top-0 border-b border-border bg-bg/80 backdrop-blur-xl"
        style={{ zIndex: 20 }}
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="shrink-0 font-mono text-sm font-semibold text-fg"
          >
            auth<span className="text-accent">.</span>patterns
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-5 sm:flex">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="whitespace-nowrap text-sm text-fg-soft transition-colors hover:text-fg"
              >
                {s.label}
              </a>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <DocsNav sections={SECTIONS} />
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-16">

        {/* Hero */}
        <div className="mb-10 sm:mb-16" style={{ animation: "rise 0.4s ease both" }}>
          <p className="text-xs font-medium uppercase tracking-wider text-accent">
            Reference
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Auth Patterns
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-fg-muted">
            Technical walkthrough of all 7 authentication flows built in this project.
            Each pattern covers UI state, server actions, Supabase API calls, and redirect
            handling — end-to-end.
          </p>
        </div>

        <div className="flex flex-col gap-14 sm:gap-20">

          {/* ── 01 Email + Password ─────────────────────────────────────── */}
          <section id="email-password" className="scroll-mt-16">
            <p className="text-xs font-medium uppercase tracking-wider text-fg-muted">01</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-fg">
              Email + Password
            </h2>
            <p className="mb-6 mt-2 text-sm text-fg-muted">
              Classic credential auth with Zod validation, sign-in and sign-up flows,
              and optional email confirmation.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <PathCard
                title="Sign In"
                badge="server"
                steps={[
                  {
                    num: 1,
                    badge: "client",
                    title: "Validate form",
                    desc: "useActionState wires the form to the signIn() Server Action. Zod emailPasswordSchema validates email + password rules on the server.",
                    code: CODE_USE_ACTION_STATE,
                  },
                  {
                    num: 2,
                    badge: "server",
                    title: "signInWithPassword",
                    desc: "Supabase checks credentials. On error, the action returns { error } which is rendered in the error banner. Email and password fields never touch the client.",
                    code: CODE_SIGN_IN,
                  },
                  {
                    num: 3,
                    badge: "server",
                    title: "Redirect on success",
                    desc: "redirect('/?success=1') is called outside the try-catch to avoid the NEXT_REDIRECT error. The SuccessToast component reads ?success=1 from the URL.",
                  },
                ]}
              />

              <PathCard
                title="Sign Up"
                badge="server"
                steps={[
                  {
                    num: 1,
                    badge: "client",
                    title: "Validate form",
                    desc: "Same Zod schema enforces min 8 chars, uppercase, lowercase, and digit. Error message is returned and displayed inline.",
                    code: CODE_ZOD_SCHEMA,
                  },
                  {
                    num: 2,
                    badge: "server",
                    title: "signUp with emailRedirectTo",
                    desc: "Calls supabase.auth.signUp() with emailRedirectTo pointing to /auth/callback. If email confirmation is disabled, a session is returned immediately.",
                    code: CODE_SIGN_UP,
                  },
                  {
                    num: 3,
                    badge: "server",
                    title: "Email confirmation",
                    desc: "If confirmation is required, the action returns a success message. The user clicks the link in their inbox, which hits /auth/callback.",
                  },
                  {
                    num: 4,
                    badge: "server",
                    title: "Callback → session",
                    desc: "GET /auth/callback extracts the code param, calls exchangeCodeForSession, and redirects to /?success=1.",
                    code: CODE_CALLBACK,
                  },
                ]}
              />
            </div>
          </section>

          {/* ── 02 Email OTP ────────────────────────────────────────────── */}
          <section id="otp" className="scroll-mt-16">
            <p className="text-xs font-medium uppercase tracking-wider text-fg-muted">02</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-fg">
              Email OTP
            </h2>
            <p className="mb-6 mt-2 text-sm text-fg-muted">
              Passwordless two-step flow — email address then 8-digit one-time code.
              No password to store or leak.
            </p>

            <div className="flex flex-col gap-3">
              <StepCard
                num={1}
                badge="client"
                title="Enter email"
                desc="Step state is managed with useState. Submitting the email form calls requestOtp() via useTransition. On success, the UI transitions to the code entry step."
              />
              <StepCard
                num={2}
                badge="server"
                title="requestOtp — send code"
                desc="Calls supabase.auth.signInWithOtp with shouldCreateUser: true. Supabase emails an 8-digit numeric OTP. Returns { ok: true, email } to advance the step."
                code={CODE_REQUEST_OTP}
              />
              <StepCard
                num={3}
                badge="client"
                title="Enter 8-digit code"
                desc="OtpInput (variant='boxes') auto-advances focus and calls onComplete when all 8 boxes are filled. The completed value is passed directly to verifyOtp()."
              />
              <StepCard
                num={4}
                badge="server"
                title="verifyOtp — exchange code"
                desc="Strips non-digits, validates length, then calls supabase.auth.verifyOtp with type: 'email'. On success redirect() fires. On failure, { error } is returned and the code boxes are cleared."
                code={CODE_VERIFY_OTP}
              />
            </div>
          </section>

          {/* ── 03 2FA / TOTP ────────────────────────────────────────────── */}
          <section id="2fa" className="scroll-mt-16">
            <p className="text-xs font-medium uppercase tracking-wider text-fg-muted">03</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-fg">
              Two-Factor Auth (TOTP)
            </h2>
            <p className="mb-6 mt-2 text-sm text-fg-muted">
              TOTP enrolment via Supabase MFA — QR code scan, code activation, then
              ongoing login verification.
            </p>

            <div className="flex flex-col gap-3">
              <StepCard
                num={1}
                badge="server"
                title="enrollTotp — generate QR"
                desc="Called automatically on mount via useEffect. Unenrolls any existing TOTP factors first (clean slate), then calls supabase.auth.mfa.enroll(). Returns factorId, QR data URI, and plain-text secret."
                code={CODE_ENROLL_TOTP}
              />
              <StepCard
                num={2}
                badge="client"
                title="Scan QR code"
                desc="The QR data URI is rendered as an <Image> inside a white-background card. A 'Can't scan?' toggle reveals the plain-text secret for manual entry in the authenticator app."
              />
              <StepCard
                num={3}
                badge="server"
                title="activateTotp — activate factor"
                desc="The user enters the 6-digit TOTP code from their app. The action calls mfa.challenge() to get a challengeId, then mfa.verify() to confirm the code. Returns { ok: true } to advance the UI to the login step."
                code={CODE_ACTIVATE_TOTP}
              />
              <StepCard
                num={4}
                badge="client"
                title="Login prompt"
                desc="After activation, the step switches to 'login'. The UI shows a success badge and a fresh OtpInput. The user enters their current TOTP code to complete sign-in."
              />
              <StepCard
                num={5}
                badge="server"
                title="loginWithTotp — verify and redirect"
                desc="Identical challenge + verify pattern to activation, but calls redirect('/?success=1') on success instead of returning."
                code={CODE_LOGIN_TOTP}
              />
            </div>

            <div className="mt-4">
              <InfoNote>
                Supabase MFA requires an existing authenticated session before enrolling TOTP.
                In a real app this is a post-login step, not a standalone sign-in flow.
              </InfoNote>
            </div>
          </section>

          {/* ── 04 Magic Link ────────────────────────────────────────────── */}
          <section id="magic-link" className="scroll-mt-16">
            <p className="text-xs font-medium uppercase tracking-wider text-fg-muted">04</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-fg">
              Magic Link
            </h2>
            <p className="mb-6 mt-2 text-sm text-fg-muted">
              One-click passwordless login — user enters email, receives a sign-in link,
              clicks it, and lands authenticated.
            </p>

            <div className="flex flex-col gap-3">
              <StepCard
                num={1}
                badge="client"
                title="Enter email"
                desc="useActionState hooks the form to sendMagicLink(). The button shows a loading state while the action is in flight."
              />
              <StepCard
                num={2}
                badge="server"
                title="sendMagicLink — dispatch email"
                desc="Calls supabase.auth.signInWithOtp with emailRedirectTo pointing to /auth/callback. Supabase sends a sign-in link with a one-time code embedded in the URL. Returns { ok: true, email }."
                code={CODE_MAGIC_LINK}
              />
              <StepCard
                num={3}
                badge="client"
                title="Waiting state UI"
                desc="When state.ok is true, the form is replaced by an envelope illustration with a pulsing dot, step-by-step instructions, and the destination email address. Link expiry is noted (60 minutes)."
              />
              <StepCard
                num={4}
                badge="server"
                title="GET /auth/callback — session exchange"
                desc="The link lands on /auth/callback with a code param. The route handler calls exchangeCodeForSession(code) which establishes the session, then redirects to /?success=1."
                code={CODE_CALLBACK}
              />
            </div>
          </section>

          {/* ── 05 Passkey ───────────────────────────────────────────────── */}
          <section id="passkey" className="scroll-mt-16">
            <p className="text-xs font-medium uppercase tracking-wider text-fg-muted">05</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-fg">
              Passkey (WebAuthn)
            </h2>
            <p className="mb-6 mt-2 text-sm text-fg-muted">
              Biometric authentication using the WebAuthn API via SimpleWebAuthn v11.
              Challenge is stored in an httpOnly cookie to prevent CSRF.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <PathCard
                title="Register"
                badge="server"
                steps={[
                  {
                    num: 1,
                    badge: "client",
                    title: "Enter email + click Create",
                    desc: "Email is required to associate the credential. The fingerprint frame glows blue with an animate-pulse overlay while the device prompt is active.",
                  },
                  {
                    num: 2,
                    badge: "server",
                    title: "getRegistrationOptions",
                    desc: "Fetches existing credentials for the email to populate excludeCredentials (prevents duplicate registration). Challenge is stored in an httpOnly cookie with maxAge: 60.",
                    code: CODE_GET_REG_OPTIONS,
                  },
                  {
                    num: 3,
                    badge: "client",
                    title: "startRegistration",
                    desc: "@simplewebauthn/browser.startRegistration() triggers the device biometric prompt. The browser creates a public/private key pair on-device. Returns a RegistrationResponseJSON.",
                  },
                  {
                    num: 4,
                    badge: "server",
                    title: "verifyRegistration + save",
                    desc: "Reads challenge from the cookie, verifies the response, then inserts credential_id, public_key (base64url), counter, and transports into the Supabase passkeys table. Redirects on success.",
                    code: CODE_VERIFY_REG,
                  },
                ]}
              />

              <PathCard
                title="Authenticate"
                badge="server"
                steps={[
                  {
                    num: 1,
                    badge: "client",
                    title: "Click Sign in",
                    desc: "No email required for authentication. The discoverable credential flow lets the device surface all registered passkeys for this relying party (rpID).",
                  },
                  {
                    num: 2,
                    badge: "server",
                    title: "getAuthenticationOptions",
                    desc: "Generates options without allowCredentials — this is the discoverable flow. The browser automatically shows all passkeys for the rpID. Challenge stored in httpOnly cookie.",
                    code: CODE_GET_AUTH_OPTIONS,
                  },
                  {
                    num: 3,
                    badge: "client",
                    title: "startAuthentication",
                    desc: "@simplewebauthn/browser.startAuthentication() shows the device passkey picker. The user selects a passkey and authenticates with biometrics. Returns AuthenticationResponseJSON.",
                  },
                  {
                    num: 4,
                    badge: "server",
                    title: "verifyAuthentication + update counter",
                    desc: "Looks up the credential by response.id, verifies the signature, then updates the counter in the DB to prevent replay attacks. Redirects on success.",
                    code: CODE_VERIFY_AUTH,
                  },
                ]}
              />
            </div>

            <div className="mt-4">
              <InfoNote>
                Credential data (credential_id, public_key, counter) is stored in a Supabase
                passkeys table. The service role key is used for DB access since WebAuthn
                does not go through Supabase Auth directly.
              </InfoNote>
            </div>
          </section>

          {/* ── 06 Social OAuth ──────────────────────────────────────────── */}
          <section id="social" className="scroll-mt-16">
            <p className="text-xs font-medium uppercase tracking-wider text-fg-muted">06</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-fg">
              Social OAuth
            </h2>
            <p className="mb-6 mt-2 text-sm text-fg-muted">
              One-click sign-in via Google or GitHub. Supabase handles the OAuth dance;
              the app only needs to initiate and finalize.
            </p>

            <div className="flex flex-col gap-3">
              <StepCard
                num={1}
                badge="client"
                title="Click provider button"
                desc="Each provider button calls signInWithProvider(id) via useTransition. The provider id ('google' | 'github') is passed directly to Supabase."
              />
              <StepCard
                num={2}
                badge="server"
                title="signInWithOAuth — get redirect URL"
                desc="Calls supabase.auth.signInWithOAuth with the provider and redirectTo: /auth/callback. Supabase returns the full OAuth URL including state param. The action calls redirect(data.url) which triggers a NEXT_REDIRECT."
                code={CODE_SOCIAL}
              />
              <StepCard
                num={3}
                badge="server"
                title="OAuth provider consent"
                desc="The browser navigates to the provider's OAuth page (Google / GitHub). After the user grants access, the provider redirects back to /auth/callback with a code param."
              />
              <StepCard
                num={4}
                badge="server"
                title="GET /auth/callback — session exchange"
                desc="The route handler calls exchangeCodeForSession(code). Supabase exchanges the code for a session and sets the auth cookie. The user is redirected to /?success=1."
                code={CODE_CALLBACK}
              />
            </div>

            <div className="mt-4">
              <InfoNote>
                Google and GitHub providers must be enabled in the Supabase dashboard under
                Authentication → Providers. Set the OAuth app's redirect URI to
                your-origin/auth/callback.
              </InfoNote>
            </div>
          </section>

          {/* ── 07 Passcode ──────────────────────────────────────────────── */}
          <section id="passcode" className="scroll-mt-16">
            <p className="text-xs font-medium uppercase tracking-wider text-fg-muted">07</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-fg">
              Passcode
            </h2>
            <p className="mb-6 mt-2 text-sm text-fg-muted">
              Client-side numeric PIN pad — no server, no Supabase. A pure UX demo
              showcasing the OtpInput component and keypad interaction.
            </p>

            <div className="flex flex-col gap-3">
              <StepCard
                num={1}
                badge="client"
                title="Numeric keypad"
                desc="A 3×4 grid of buttons (1–9, blank, 0, backspace). Each tap appends a digit to the code string via useState. The backspace key slices the last character."
              />
              <StepCard
                num={2}
                badge="client"
                title="OtpInput display"
                desc="OtpInput with variant='underline' and mask=true renders the code as bullet dots (like a PIN pad). Also accepts keyboard input via its own onChange handler."
              />
              <StepCard
                num={3}
                badge="client"
                title="Auto-submit at 6 digits"
                desc="Both the keypad and OtpInput's onComplete call verify() when code.length reaches 6. A 600ms setTimeout simulates a server round-trip and shows the loading state."
                code={CODE_PASSCODE}
              />
              <StepCard
                num={4}
                badge="client"
                title="Success or error"
                desc="If the code matches CORRECT ('123456'), router.push('/?success=1') navigates away. Otherwise, error state is set (red dot on OtpInput), the code is cleared, and the user can retry."
              />
            </div>

            <div className="mt-4">
              <InfoNote>
                This is a demo pattern only. In production, PIN verification must happen
                server-side against a hashed value — never hardcode the correct PIN in
                client code.
              </InfoNote>
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-5 sm:px-6 sm:py-6">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-fg-muted transition-colors hover:text-fg"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 4L6 8l4 4" />
            </svg>
            Back to patterns
          </Link>
          <span className="font-mono text-sm text-fg-muted">
            auth<span className="text-accent">.</span>patterns
          </span>
        </div>
      </footer>

    </div>
  );
}
