export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Welcome Section */}
        <section className="rounded-3xl bg-black px-6 py-10 text-white md:px-10">
          <p className="text-sm font-medium uppercase tracking-wider text-gray-400">
            D-CHRIS INTELLECTUAL ACADEMY
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-5xl">
            Welcome to your learning space
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-300">
            Access JAMB tutorials, past questions, study materials, practice
            tests and important updates from schools, all in one place.
          </p>

          <div className="mt-7">
            <a
              href="/tutorials"
              className="inline-flex rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
            >
              Explore Tutorials
            </a>
          </div>
        </section>

        {/* Quick Access */}
        <section className="mt-8">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-black">
              Quick Access
            </h2>

            <p className="mt-1 text-sm text-gray-600">
              Everything you need for your academic preparation.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            <DashboardCard
              title="JAMB Tutorials"
              description="Join our structured JAMB preparation classes and prepare effectively for your examination."
              link="/tutorials"
              button="View Tutorials"
            />

            <DashboardCard
              title="Past Questions"
              description="Get access to JAMB, Post-UTME and other examination past questions."
              link="/past-questions"
              button="View Resources"
            />

            <DashboardCard
              title="Study Materials"
              description="Access useful PDFs, syllabuses, notes and other academic resources."
              link="/materials"
              button="Browse Materials"
            />

            <DashboardCard
              title="CBT Practice"
              description="Test your knowledge with practice questions and timed examinations."
              link="/practice"
              button="Start Practice"
            />

          </div>
        </section>

        {/* Updates + Notifications */}
        <section className="mt-10 grid gap-6 lg:grid-cols-2">

          <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-black">
                  Latest School Updates
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Stay informed about important announcements.
                </p>
              </div>

              <a
                href="/school-updates"
                className="text-sm font-semibold text-black hover:underline"
              >
                View all
              </a>
            </div>

            <div className="mt-6 space-y-4">

              <div className="rounded-xl border border-gray-200 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Admission Update
                </p>

                <h3 className="mt-2 font-semibold text-black">
                  Important admission and Post-UTME information
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Get the latest information about registration,
                  screening and admission processes.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Examination Update
                </p>

                <h3 className="mt-2 font-semibold text-black">
                  Stay updated with examination deadlines
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Important examination dates and deadlines will be
                  published here.
                </p>
              </div>

            </div>
          </div>

          {/* Notifications */}
          <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-200">

            <h2 className="text-xl font-bold text-black">
              Notifications
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Important information about your account and learning.
            </p>

            <div className="mt-6 rounded-xl bg-gray-50 p-6 text-center">
              <p className="text-sm font-medium text-black">
                You're all caught up.
              </p>

              <p className="mt-2 text-sm text-gray-500">
                New tutorial announcements, school updates and
                important notifications will appear here.
              </
