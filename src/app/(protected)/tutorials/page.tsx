import Link from "next/link";

const subjects = [
  {
    title: "English Language",
    description: "English Language for JAMB",
  },
  {
    title: "Mathematics",
    description: "Mathematics for JAMB",
  },
  {
    title: "Physics",
    description: "Physics for JAMB",
  },
  {
    title: "Chemistry",
    description: "Chemistry for JAMB",
  },
  {
    title: "Biology",
    description: "Biology for JAMB",
  },
  {
    title: "Economics",
    description: "Economics for JAMB",
  },
  {
    title: "Government",
    description: "Government for JAMB",
  },
  {
    title: "Literature in English",
    description: "Complete Literature in English Foundation",
  },
  {
    title: "Commerce",
    description: "Commerce for JAMB",
  },
  {
    title: "Principles of Accounts",
    description: "Principles of Accounts for JAMB",
  },
  {
    title: "Agricultural Science",
    description: "Agricultural Science for JAMB",
  },
  {
    title: "Geography",
    description: "Geography for JAMB",
  },
  {
    title: "Christian Religious Studies",
    description: "CRS preparation for JAMB",
  },
  {
    title: "Islamic Religious Studies",
    description: "IRS preparation for JAMB",
  },
  {
    title: "French",
    description: "French for JAMB",
  },
  {
    title: "Hausa",
    description: "Hausa for JAMB",
  },
  {
    title: "Igbo",
    description: "Igbo for JAMB",
  },
  {
    title: "Yoruba",
    description: "Yoruba for JAMB",
  },
];

const preparation = [
  {
    title: "How to Prepare for JAMB",
    description:
      "Learn effective study techniques, preparation methods and strategies for the examination.",
  },
  {
    title: "JAMB Syllabus",
    description:
      "Review the important topics and areas to study for your selected JAMB subjects.",
  },
  {
    title: "JAMB Recommended Textbooks",
    description:
      "Discover recommended textbooks and useful study resources for your preparation.",
  },
  {
    title: "JAMB Exam Tips & Strategies",
    description:
      "Learn useful techniques for managing time, answering questions and approaching the examination.",
  },
  {
    title: "JAMB Subject Combinations",
    description:
      "Understand the appropriate subject combinations for different courses and programmes.",
  },
  {
    title: "JAMB Revision Planner",
    description:
      "Organise your study schedule and stay consistent throughout your preparation.",
  },
];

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

          <p className="mt-4 max-w-3xl text-base leading-7 text-gray-300">
            Prepare for your JAMB examination with structured subject
            tutorials, important topics, study resources and preparation
            guides.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-black">
            JAMB Subjects
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            Select a subject to access its tutorials and learning resources.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
              <Link
                key={subject.title}
                href="#"
                className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-black group-hover:underline">
                  {subject.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {subject.description}
                </p>

                <p className="mt-5 text-sm font-semibold text-black">
                  Start Learning →
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-black">
            JAMB Preparation
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            Helpful resources to guide you throughout your JAMB preparation.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {preparation.map((item) => (
              <Link
                key={item.title}
                href="#"
                className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-black group-hover:underline">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>

                <p className="mt-5 text-sm font-semibold text-black">
                  Open Resource →
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-200">
          <h2 className="text-xl font-bold text-black">
            Keep Learning
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600">
            New lessons, study materials and preparation resources will be
            added to D-CHRIS Intellectual Academy. Check back regularly for
            new content.
          </p>
        </section>

      </div>
    </main>
  );
      }
