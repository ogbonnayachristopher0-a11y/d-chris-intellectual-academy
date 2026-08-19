import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="hidden min-h-[calc(100vh-80px)] w-64 shrink-0 border-r border-gray-200 bg-white md:block">
      <div className="p-6">
        <h2 className="text-xl font-bold text-black">
          D-CHRIS
        </h2>

        <p className="text-sm font-semibold text-black">
          INTELLECTUAL ACADEMY
        </p>

        <div className="mt-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-black">
            Learning
          </p>

          <nav className="space-y-1">
            <Link
              href="/dashboard"
              className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
            >
              Dashboard
            </Link>

            <Link
              href="/tutorials"
              className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
            >
              JAMB Tutorials
            </Link>

            <Link
              href="/past-questions"
              className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
            >
              Past Questions
            </Link>

            <Link
              href="/materials"
              className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
            >
              Study Materials
            </Link>

            <Link
              href="/practice"
              className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
            >
              CBT Practice
            </Link>
          </nav>
        </div>

        <div className="mt-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-black">
            Information
          </p>

          <nav className="space-y-1">
            <Link
              href="/school-updates"
              className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
            >
              School Updates
            </Link>

            <Link
              href="/notifications"
              className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
            >
              Notifications
            </Link>
          </nav>
        </div>

        <div className="mt-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-black">
            Account
          </p>

          <nav className="space-y-1">
            <Link
              href="/purchases"
              className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
            >
              My Purchases
            </Link>

            <Link
              href="/profile"
              className="block rounded-lg px-4 py-3 font-medium text-black hover:bg-gray-100"
            >
              Profile
            </Link>
          </nav>
        </div>
      </div>
    </aside>
  );
}
