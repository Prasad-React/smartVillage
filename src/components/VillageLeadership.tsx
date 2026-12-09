
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const leaders = [
  {
    name: "Baby Nayana Garu",
    role: "Member of Legislative Assembly",
    con: "Bobbili",
    image: "/mla.jpg",
    category: "Public Representative",
  },
  {
    name: "Gorja Srinu Garu",
    role: "Village President",
    con: "Piridi",
    image: "/images/village-president.jpg",
    category: "Village Leadership",
  },
  {
    name: "Durgasi Ramakrishna Garu",
    role: "Ward Member",
    con: "Kolliavalasa",
    image: "/wm.jpeg",
    category: "Village Leadership",
  }
 
];

export default function VillageLeadership() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container-page">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="section-kicker">Our Representatives</p>

          <h2 className="mt-3 font-display text-3xl font-extrabold text-forest md:text-4xl">
            Village Leadership
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-stone-600">
            Meet the representatives and leaders working towards the
            development and well-being of Kollivalasa.
          </p>
        </div>

        {/* Leadership Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {leaders.map((leader) => (
            <article
              key={leader.name}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden bg-[#edf2e9]">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <span className="absolute bottom-4 left-4 rounded-full bg-forest px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-white">
                  {leader.category}
                </span>
              </div>

              <div className="p-5 text-center">
                <h3 className="font-display text-xl font-extrabold text-forest">
                  {leader.name}
                </h3>

                <p className="mt-2 text-sm font-medium text-green-700">
                  {leader.role}
                </p>
                <p className="mt-2 text-sm font-medium text-green-700">
                  {leader.con}
                </p>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-stone-500">
                  <MapPin size={14} />
                  Kollivalasa
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All */}
        <div className="mt-10 text-center">
          <Link
            to="/leadership"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-bold text-white transition hover:bg-green-800"
          >
            View All Representatives
            <ArrowRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}
