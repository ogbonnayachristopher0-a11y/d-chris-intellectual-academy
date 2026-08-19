export default function DashboardPage() {
  return (
    <main className="px-5 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">
        <section className="rounded-2xl bg-black px-6 py-10 text-white md:px-10">
          <p className="text-sm font-medium text-gray-300">
            D-CHRIS INTELLECTUAL ACADEMY
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Welcome to your dashboard
          </h1>

          <p className="mt-4 max-w-2xl text-gray-300">
            Access tutorials, past questions, study materials, practice tests
            and important school updates all in one place.
          </p>
        </section>

        <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            title="JAMB Tutorials"
            description="Join tutorials and prepare for your examinations."
          />

          <DashboardCard
            title="Past Questions"
            description="Access JAMB, Post-UTME and other past questions."
          />

          <DashboardCard
            title="Study Materials"
            description="Find useful PDFs, notes and learning resources."
          />

          <DashboardCard
            title="CBT Practice"
            description="Practice questions and test your knowledge."
          />
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="text-xl font-bold text-black">
              Latest School Updates
            </h2>

            <p className="mt-3 text-sm text-gray-600">
              Important admission, Post-UTME, examination and school
              announcements will appear here.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="text-xl font-bold text-black">
              Your Activity
            </h2>

            <p className="mt-3 text-sm text-gray-600">
              Your tutorials, purchases, practice tests and learning progress
              will appear here.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

function DashboardCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition hover:shadow-md">
      <h2 className="text-lg font-bold text-black">{title}</h2>

      <p className="mt-3 text-sm leading-6 text-gray-600">
        {description}
      </p>
    </div>
  );
}
