export default function TutorialsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">

        <section className="rounded-3xl bg-black px-6 py-10 text-white md:px-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">
            D-CHRIS INTELLECTUAL ACADEMY
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-5xl">
            JAMB Tutorials
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-300">
            Prepare for JAMB with structured tutorials, subject-based lessons,
            practice questions and useful learning resources.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-black">
            Choose a Subject
          </h2>

          <p className="mt-2 text-gray-600">
            Select a subject to begin your preparation.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            <SubjectCard
              title="English Language"
              description="JAMB Use of English lessons, comprehension, grammar and practice."
            />

            <SubjectCard
              title="Mathematics"
              description="Learn important JAMB Mathematics topics and practise questions."
            />

            <SubjectCard
              title="Physics"
              description="Study important Physics concepts and prepare with practice questions."
            />

            <SubjectCard
              title="Chemistry"
              description="Review Chemistry topics and strengthen your examination preparation."
            />

          </div>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2">

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="text-xl font-bold text-black">
              Tutorial Classes
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Join our intensive JAMB tutorial sessions and learn from
              carefully selected topics and examination materials.
            </p>

            <button
              type="button"
              className="mt-6 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
            >
              View Tutorial Classes
            </button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="text-xl font-bold text-black">
              Need Study Materials?
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Get access to useful PDFs, syllabuses, revision materials and
              other resources to support your JAMB preparation.
            </p>

            <a
              href="/materials"
              className="mt-6 inline-block rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
            >
              View Study Materials
            </a>
          </div>

        </section>

        <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <h2 className="text-xl font-bold text-black">
            JAMB Preparation
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-3">

            <InfoCard
              title="Learn"
              text="Study important topics and understand the concepts behind JAMB questions."
            />

            <InfoCard
              title="Practise"
              text="Test yourself with past questions and CBT practice."
            />

            <InfoCard
              title="Improve"
              text="Track your performance and focus on areas where you need more practice."
            />

          </div>
        </section>

      </div>
    </main>
  );
}

function SubjectCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-xl font-bold text-black">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-gray-600">
        {description}
      </p>

      <button
        type="button"
        className="mt-5 text-sm font-semibold text-black hover:underline"
      >
        Start Learning →
      </button>
    </div>
  );
}

function InfoCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 p-5">
      <h3 className="font-bold text-black">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-600">
        {text}
      </p>
    </div>
  );
}
