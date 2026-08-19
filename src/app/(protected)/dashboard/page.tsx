export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">

        <section className="rounded-3xl bg-black px-6 py-10 text-white md:px-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">
            D-CHRIS INTELLECTUAL ACADEMY
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-5xl">
            Welcome to your learning hub
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-300">
            Access JAMB tutorials, past questions, study materials, CBT
            practice and important school updates all in one place.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="/tutorials"
              className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-gray-200"
            >
              Explore Tutorials
            </a>

            <a
              href="/past-questions"
              className="rounded-lg border border-gray-600 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
            >
              View Past Questions
            </a>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-black">
            What you can do here
          </h2>

          <p className="mt-2 text-gray-600">
            Everything you need to prepare, practise and stay informed.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <FeatureCard
              title="JAMB Tutorials"
              description="Access structured tutorials and learning resources designed to help you prepare for JAMB."
              href="/tutorials"
            />

            <FeatureCard
              title="Past Questions"
              description="Practise with JAMB, Post-UTME and other examination past questions."
              href="/past-questions"
            />

            <FeatureCard
              title="Study Materials"
              description="Find useful notes, PDFs, syllabuses and revision materials."
              href="/materials"
            />

            <FeatureCard
              title="CBT Practice"
              description="Test yourself with practice questions and improve your examination speed."
              href="/practice"
            />

            <FeatureCard
              title="School Updates"
              description="Stay informed about admission, screening, Post-UTME and other school announcements."
              href="/school-updates"
            />

            <FeatureCard
              title="Notifications"
              description="Receive important updates and announcements from D-CHRIS Intellectual Academy."
              href="/notifications"
            />

          </div>
        </section>

        <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <h2 className="text-xl font-bold text-black">
            Stay updated
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600">
            New tutorial announcements, school updates and important
            notifications will appear here. Check your notifications
            regularly so you don&apos;t miss important information.
          </p>
        </section>

      </div>
    </main>
  );
}

function FeatureCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-md"
    >
      <h3 className="text-xl font-bold text-black group-hover:underline">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-gray-600">
        {description}
      </p>

      <p className="mt-5 text-sm font-semibold text-black">
        Open →
      </p>
    </a>
  );
}
