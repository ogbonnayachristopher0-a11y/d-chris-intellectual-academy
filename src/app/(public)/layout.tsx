import {
  LoginLink,
  RegisterLink,
} from "@kinde-oss/kinde-auth-nextjs/components";

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-85px)] items-center justify-center px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Welcome to D-Chris Intellectual Academy
        </p>

        <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Learn today.
          <br />
          Build your future.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          A learning platform created to help students gain knowledge,
          develop valuable skills, and grow with confidence.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <LoginLink className="rounded-lg bg-black px-7 py-3.5 text-sm font-semibold text-white transition hover:opacity-80">
            Log in
          </LoginLink>

          <RegisterLink className="rounded-lg border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
            Create an account
          </RegisterLink>
        </div>
      </div>
    </main>
  );
}
