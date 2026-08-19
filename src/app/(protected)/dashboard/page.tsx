export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">

        <section className="rounded-3xl bg-black px-6 py-10 text-white md:px-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">
            D-CHRIS INTELLECTUAL ACADEMY
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-5xl">
            Welcome to D-CHRIS Intellectual Academy
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-300">
            Your learning hub for JAMB preparation, study resources,
            examination practice and important educational updates.
          </p>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2">

          <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-200">
            <h2 className="text-xl font-bold text-black">
              Your Learning Journey
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Access your learning resources, practise for examinations,
              monitor your activities and keep up with important updates.
            </p>

            <p className="mt-5 text-sm font-semibold text-black">
              Everything you need, in one place.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-200">
            <h2 className="text-xl font-bold text-black">
              Stay Informed
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Important admission information, school announcements,
              tutorial updates and other educational opportunities will
              be made available through the academy.
            </p>

            <p className="mt-5 text-sm font-semibold text-black">
              Check your notifications regularly.
            </p>
          </div>

        </section>

        <section className="mt-8 rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-200">
          <h2 className="text-xl font-bold text-black">
            Welcome to your dashboard
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600">
            Use the navigation menu to explore JAMB tutorials, past questions,
            study materials, CBT practice, school updates and other services
            available on D-CHRIS Intellectual Academy.
          </p>
        </section>

      </div>
    </main>
  );
}
