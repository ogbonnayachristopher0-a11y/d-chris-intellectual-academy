import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 border-r border-slate-200 bg-white p-5">
      <h2 className="mb-8 text-lg font-bold">
        D-CHRIS
        <span className="block text-sm text-slate-500">
          Intellectual Academy
        </span>
      </h2>

      <nav className="space-y-2">
        <Link
          href="/dashboard"
          className="block rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          🏠 Dashboard
        </Link>

        <Link
          href="/tutorials"
          className="block rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          📚 JAMB Tutorials
        </Link>

        <Link
          href="/past-questions"
          className="block rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          📄 Past Questions
        </Link>

        <Link
          href="/school-updates"
          className="block rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          🎓 School Updates
        </Link>

        <Link
          href="/practice"
          className="block rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          📝 CBT Practice
        </Link>

        <Link
          href="/notifications"
          className="block rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          🔔 Notifications
        </Link>

        <Link
          href="/purchases"
          className="block rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          💳 My Purchases
        </Link>

        <Link
          href="/profile"
          className="block rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          👤 Profile
        </Link>
      </nav>
    </aside>
  );
}
