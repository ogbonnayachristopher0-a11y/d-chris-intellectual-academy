import {
  LoginLink,
  LogoutLink,
  RegisterLink,
} from "@kinde-oss/kinde-auth-nextjs/components";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import Link from "next/link";

interface HeaderProps {
  showNav?: boolean;
}

export default async function Header({ showNav = true }: HeaderProps) {
  const { isAuthenticated } = getKindeServerSession();
  const authenticated = await isAuthenticated();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        {/* Academy Logo / Name */}
        <Link href="/" className="group">
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
              D-CHRIS
              <span className="text-slate-500"> INTELLECTUAL ACADEMY</span>
            </h1>

            <p className="text-xs font-medium text-slate-500">
              Learn • Build • Grow
            </p>
          </div>
        </Link>

        {/* Navigation */}
        {showNav && (
          <nav>
            {authenticated ? (
              <ul className="flex items-center gap-2 sm:gap-4">
                <li>
                  <Link
                    href="/dashboard"
                    className="hidden text-sm font-medium text-slate-700 hover:text-black sm:block"
                  >
                    Dashboard
                  </Link>
                </li>

                <li>
                  <LogoutLink className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                    Log out
                  </LogoutLink>
                </li>
              </ul>
            ) : (
              <ul className="flex items-center gap-2 sm:gap-3">
                <li>
                  <LoginLink className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                    Log in
                  </LoginLink>
                </li>

                <li>
                  <RegisterLink className="rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
                    Register
                  </RegisterLink>
                </li>
              </ul>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
