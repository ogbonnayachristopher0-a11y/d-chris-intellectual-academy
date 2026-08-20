import Link from "next/link";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";

export default async function MainHeader() {
  return (
    <>
      <div className="bg-green-900 px-4 py-2 text-xs text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-4">
            <Link href="/school-updates" className="hover:underline">
              School Updates
            </Link>

            <Link href="/notifications" className="hover:underline">
              Notifications
            </Link>

            <Link href="/scholarships" className="hover:underline">
              Scholarships
            </Link>
          </div>

          <div className="flex gap-4">
            <Link href="/contact" className="hover:underline">
              Contact Us
            </Link>

            <Link href="/help" className="hover:underline">
              Help & FAQ
            </Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/dashboard" className="leading-tight">
            <div className="text-xl font-extrabold tracking-tight text-black">
              D-CHRIS
            </div>

            <div className="text-xs font-semibold tracking-wide text-gray-700">
              INTELLECTUAL ACADEMY
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-black lg:flex">
            <Link href="/dashboard" className="hover:text-green-700">
              Home
            </Link>

            <Link href="/tutorials" className="hover:text-green-700">
              JAMB Tutorials
            </Link>

            <Link href="/past-questions" className="hover:text-green-700">
              Past Questions
            </Link>

            <Link href="/materials" className="hover:text-green-700">
              Study Materials
            </Link>

            <Link href="/school-updates" className="hover:text-green-700">
              Updates
            </Link>

            <LogoutLink className="rounded-md bg-black px-4 py-2 text-white hover:bg-gray-800">
              Log out
            </LogoutLink>
          </nav>

          <div className="lg:hidden">
            <LogoutLink className="rounded-md bg-black px-3 py-2 text-xs font-semibold text-white">
              Log out
            </LogoutLink>
          </div>
        </div>
      </header>
    </>
  );
}
