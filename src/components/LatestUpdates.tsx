
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const updates = [
  {
    id: 1,
    category: "Development",
    date: "December 2026",
    title: "Village Road Development",
    description:
      "Updates about road improvement and infrastructure development in Kollivalasa.",
    image: "/road4.png",
  },
  {
    id: 2,
    category: "Community",
    date: "December 2026",
    title: "Clean Village Campaign",
    description:
      "Community participation in maintaining cleanliness and improving village surroundings.",
   image: "/road2.jpeg"
  },
  {
    id: 3,
    category: "Street Lights",
    date: "December 2026",
    title: "Street Light Development Activities",
    description:
      "Latest activities and improvements supporting education in our village.",
    image: "/light.png",
  },
];

export default function LatestUpdates() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container-page">

        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-green-700">
              What's Happening
            </p>

            <h2 className="mt-3 font-display text-3xl font-extrabold text-forest md:text-4xl">
              Latest Village Updates
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Stay connected with the latest developments, activities,
              announcements and events in Kollivalasa.
            </p>
          </div>

          <Link
            to="/updates"
            className="inline-flex items-center gap-2 font-bold text-green-700 transition hover:gap-3"
          >
            View All Updates
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Update Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {updates.map((update) => (
            <article
              key={update.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-72 overflow-hidden bg-slate-100">
                <img
                  src={update.image}
                  alt={update.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="rounded-full bg-green-50 px-3 py-1 font-bold text-green-700">
                    {update.category}
                  </span>

                  <span className="flex items-center gap-1 text-slate-500">
                    <CalendarDays size={14} />
                    {update.date}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-forest">
                  {update.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {update.description}
                </p>

                <Link
                  to="/updates"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-900"
                >
                  Read More
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Location Note */}
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500">
          <MapPin size={16} />
          <span>Kollivalasa Smart Village</span>
        </div>

      </div>
    </section>
  );
}
