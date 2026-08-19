import { LoginLink, RegisterLink } from "@kinde-oss/kinde-auth-nextjs/components";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center gap-4">
      <LoginLink className="rounded bg-black px-6 py-3 text-white">
        Log in
      </LoginLink>

      <RegisterLink className="rounded border border-black px-6 py-3">
        Register
      </RegisterLink>
    </main>
  );
}
