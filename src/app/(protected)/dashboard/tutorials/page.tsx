export default function TutorialsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">

        <section className="rounded-3xl bg-black px-6 py-10 text-white md:px-10">
          <p className="text-sm font-medium uppercase tracking-wider text-gray-400">
            D-CHRIS INTELLECTUAL ACADEMY
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            JAMB Tutorials
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-gray-300">
            Prepare effectively for the JAMB UTME examination with structured
            lessons, practice questions, revision materials and guided
            preparation.
          </p>
        </section>

        <section className="mt-10">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-black">
              Available Tutorials
            </h2>

            <p className="mt-1 text-sm text-gray-600">
              Choose a tutorial and start preparing for your examination.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            <TutorialCard
              title="JAMB UTME Intensive Tutorial"
              description="A comprehensive preparation programme covering the major UTME subjects with lessons, practice questions and revision."
              price="₦5,000"
            />

            <TutorialCard
              title="JAMB Mathematics Tutorial"
              description="Focused Mathematics preparation with worked examples, practice questions and examination techniques."
              price="₦3,000"
            />

            <TutorialCard
              title="JAMB English Tutorial"
              description="Improve your Use of English performance through structured lessons and examination practice."
              price="₦3,000"
            />

            <TutorialCard
              title="JAMB Physics Tutorial"
              description="Prepare for UTME Physics with topic-by-topic lessons and practice questions."
              price="₦3,000"
            />

            <TutorialCard
              title="JAMB Chemistry Tutorial"
              description="Build your Chemistry knowledge with focused lessons and UTME-style practice."
              price="₦3,000"
            />

            <TutorialCard
              title="JAMB Biology Tutorial"
              description="Revise important Biology topics and practise questions commonly tested in UTME."
              price="₦3,000"
            />

          </div>
        </section>

        <section className="mt-10 rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-200">
          <h2 className="text-xl font-bold text-black">
            What You Get
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Benefit text="Structured lessons" />
            <Benefit text="Practice questions" />
            <Benefit text="Revision materials" />
            <Benefit text="Examination guidance" />
          </div>
        </section>

      </div>
    </main>
  );
}

function TutorialCard({
  title,
  description,
  price,
}: {
  title: string;
  description: string;
  price: string;
}) {
  return (
    <div className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-md">

      <h3 className="text-xl font-bold text-black">
        {title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-6 text-gray-600">
        {description}
      </p>

      <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
        <div>
          <p className="text-xs text-gray-500">
            Tutorial fee
          </p>

          <p className="mt-1 text-xl font-bold text-black">
            {price}
          </p>
        </div>

        <button
          type="button"
          className="rounded-lg bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Enroll
        </button>
      </div>

    </div>
  );
}

function Benefit({ text }: { text: string }) {
  return (
    <div className="rounded-xl border border-gray-200 p-4">
      <p className="text-sm font-semibold text-black">
        {text}
      </p>
    </div>
  );
}
