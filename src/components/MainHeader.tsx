import { LoginLink, LogoutLink, RegisterLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import Image from "next/image";
import Link from "next/link";
import KindeLogo from "../app/assets/kinde.svg";
import NextLogo from "../app/assets/next.svg";

interface HeaderProps {
  showNav?: boolean;
}

export default async function Header({ showNav = true }: HeaderProps) {
  const { isAuthenticated } = getKindeServerSession();

  return (
    <header className="sticky top-0 z-10 flex w-full flex-col items-center justify-between gap-4 border-b border-b-slate-100 bg-white/70 p-4 backdrop-blur-md sm:flex-row sm:gap-0 md:p-8 dark:border-b-slate-900 dark:bg-slate-950/85">
      <div className="flex items-center gap-2">
        <Link
          href="https://kinde.com"
          target="_blank"
          rel="noopener noreferrer"
          title="Go to the Kinde marketing website"
        >
          <Image
            src={KindeLogo}
            width={64}
            height={21}
            alt="Kinde logo"
            fetchPriority="high"
            decoding="async"
            priority
            className="dark:invert"
          />
        </Link>
        <svg height="32" viewBox="0 0 32 32" width="32">
          <path d="M22 5L9 28" stroke="#eaeaea" strokeLinecap="round" strokeLinejoin="round"></path>
        </svg>
        <Link
          href="https://nextjs.org"
          target="_blank"
          rel="noopener noreferrer"
          title="Visit the Next.js website"
        >
          <Image
            src={NextLogo}
            width={90}
            height={18}
            alt="Next.js logo"
            fetchPriority="high"
            decoding="async"
            priority
            className="dark:invert"
          />
        </Link>
      </div>

      {showNav ? (
        <nav className="font-medium">
          <ul className="flex items-center gap-4">
            {(await isAuthenticated()) ? (
              <li>
                <LogoutLink>Log out</LogoutLink>
              </li>
            ) : (
              <>
                <li>
                  <LoginLink className="button button-uncontained">
                    Sign in
                  </LoginLink>
                </li>
                <li>
                  <RegisterLink className="button">Register</RegisterLink>
                </li>
              </>
            )}
          </ul>
        </nav>
      ) : (
        <div className="flex items-center gap-4">
          <a
            target="_blank"
            href="https://github.com/kinde-starter-kits/kinde-nextjs-vercel-starter"
            rel="noopener noreferrer"
            className="focus-visible:ring-ring border-input hover:bg-accent hover:text-accent-foreground bg-background inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md border px-4 py-2 text-sm font-medium shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50 dark:border-black"
          >
            GitHub
          </a>

          <a
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-visible:ring-ring text-primary-foreground inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md bg-black px-4 py-2 text-sm font-medium text-white shadow transition-colors focus-visible:outline-none focus-visible:ring-1"
          >
            Deploy to Vercel
          </a>
        </div>
      )}
    </header>
  );
}
