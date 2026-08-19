export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Welcome */}
        <section className="rounded-2xl bg-black p-8 text-white shadow-lg">
          <p className="text-sm text-slate-300">D-CHRIS INTELLECTUAL ACADEMY</p>

          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Welcome to your dashboard 👋
          </h1>

          <p className="mt-3 max-w-2xl text-slate-300">
            Learn, practice, track your progress and build the knowledge you
            need to succeed.
          </p>
        </section>

        {/* Dashboard cards */}
        <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-3xl">📚</p>
            <h2 className="mt-4 font-semibold">My Courses</h2>
            <p className="mt-2 text-sm text-slate-500">
              View and continue your courses.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-3xl">📖</p>
            <h2 className="mt-4 font-semibold">Study Materials</h2>
            <p className="mt-2 text-sm text-slate-500">
              Access notes, PDFs and learning resources.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-3xl">📝</p>
            <h2 className="mt-4 font-semibold">Tests & Assignments</h2>
            <p className="mt-2 text-sm text-slate-500">
              Complete tests and assignments.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-3xl">📊</p>
            <h2 className="mt-4 font-semibold">My Progress</h2>
            <p className="mt-2 text-sm text-slate-500">
              Track your learning progress and results.
            </p>
          </div>
        </section>

        {/* Getting started */}
        <section className="mt-8 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-bold text-slate-900">
            Getting Started
          </h2>

          <p className="mt-2 text-slate-500">
            Choose a learning option above to begin your journey.
          </p>
        </section>
      </div>
    </main>
  );
}
