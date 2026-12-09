import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, Menu, X, MapPin, Users, Sprout, HeartHandshake, Droplets,
  GraduationCap, Route, Lightbulb, CalendarDays, Megaphone, HandHeart,
  Facebook, Instagram, Youtube, ChevronRight, Leaf, Play, Phone, Mail
} from "lucide-react";

const photo = {
  hero: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85",
  road: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80",
  water: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=900&q=80",
  school: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
  event: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
  village: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80"
};

const programs = [
  { icon: Route, tag: "Infrastructure", title: "Better Roads, Better Connections", desc: "Working towards safer roads and improved access to every part of our village.", status: "In progress", image: photo.road },
  { icon: Droplets, tag: "Basic facilities", title: "Clean Drinking Water", desc: "Supporting reliable access to clean and safe drinking water for every family.", status: "Proposed", image: photo.water },
  { icon: GraduationCap, tag: "Education", title: "Learning for Every Child", desc: "Creating better learning opportunities and supporting our village students.", status: "Ongoing", image: photo.school }
];

const updates = [
  { date: "12", month: "DEC", type: "Village update", title: "Village development committee meeting", desc: "Community members are invited to discuss priority development works." },
  { date: "08", month: "DEC", type: "Announcement", title: "Volunteer registration is open", desc: "Join hands with local volunteers to make our village cleaner and greener." },
  { date: "02", month: "DEC", type: "Community", title: "Upcoming cultural celebrations", desc: "Stay connected for details about upcoming village events and festivities." }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [amount, setAmount] = useState("1000");
  const nav = ["Home", "About", "Development", "Updates", "Gallery", "Contact"];
  const go = (label: string) => {
    document.getElementById(label.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="overflow-hidden bg-cream">
      <div className="bg-forest text-white">
        <div className="container-page flex min-h-9 items-center justify-between gap-3 text-[11px] sm:text-xs">
          <p className="flex items-center gap-2"><MapPin size={13} /> Kollivalasa Village, Andhra Pradesh, India</p>
          <p className="hidden sm:block">Together for a stronger, smarter village</p>
          <a href="#contact" className="font-semibold hover:text-green-200">Get in touch <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-green-950/5 bg-white/95 backdrop-blur">
        <div className="container-page flex h-[76px] items-center justify-between">
          <button onClick={() => go("home")} className="flex items-center gap-3 text-left">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest text-white shadow-soft"><Sprout size={24}/></span>
            <span><span className="block font-display text-lg font-extrabold leading-tight text-forest">Kollivalasa</span><span className="text-[10px] font-bold uppercase tracking-[.2em] text-stone-500">Smart Village</span></span>
          </button>
          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => <button key={item} onClick={() => go(item)} className="text-[13px] font-semibold text-stone-600 transition hover:text-forest">{item}</button>)}
          </nav>
          <a href="#donate" className="hidden items-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-bold text-white transition hover:bg-green-800 sm:flex">Support our village <HeartHandshake size={16}/></a>
          <button className="rounded-xl p-2 text-forest lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
        {menuOpen && <div className="border-t border-stone-100 bg-white px-5 py-4 lg:hidden">{nav.map(item => <button key={item} onClick={() => go(item)} className="block w-full py-3 text-left text-sm font-semibold text-stone-700">{item}</button>)}<a href="#donate" onClick={() => setMenuOpen(false)} className="mt-2 block rounded-xl bg-forest px-4 py-3 text-center text-sm font-bold text-white">Support our village</a></div>}
      </header>

      <main>
        <section id="home" className="relative isolate min-h-[610px] bg-forest">
          <div className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: `url(${photo.hero})` }}/>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#092b1b]/95 via-[#0b3823]/75 to-[#0b3823]/20"/>
          <div className="container-page grid min-h-[610px] items-center py-20 lg:grid-cols-[1.15fr_.85fr]">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="max-w-2xl text-white">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[.16em] text-green-100"><Leaf size={14}/> Our village. Our responsibility.</span>
              <h1 className="font-display text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[68px]">Growing together.<br/><span className="text-[#b8e5a6]">Building tomorrow.</span></h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">A connected community working together for a cleaner, greener and better Kollivalasa. Explore our initiatives, celebrate our culture and be part of our progress.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#development" className="inline-flex items-center gap-2 rounded-full bg-[#b9e7a6] px-6 py-4 text-sm font-extrabold text-forest transition hover:bg-white">Explore development <ArrowRight size={17}/></a>
                <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"><Play size={15}/> Discover our village</a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs font-medium text-white/75"><span className="flex items-center gap-2"><MapPin size={14}/> Andhra Pradesh</span><span className="flex items-center gap-2"><Users size={14}/> One community</span><span className="flex items-center gap-2"><Sprout size={14}/> A greener future</span></div>
            </motion.div>
            <div className="hidden justify-end lg:flex">
              <div className="w-[285px] rounded-[28px] border border-white/25 bg-white/10 p-6 text-white shadow-2xl backdrop-blur-md">
                <span className="text-xs font-bold uppercase tracking-widest text-green-100">Our shared vision</span>
                <p className="mt-5 font-display text-3xl font-extrabold leading-tight">A village that moves forward, together.</p>
                <div className="my-6 h-px bg-white/25"/>
                <p className="text-sm leading-6 text-white/75">Every idea matters. Every helping hand makes a difference. Every step takes Kollivalasa forward.</p>
                <a href="#donate" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#c8f0b7]">Be part of the change <ArrowRight size={16}/></a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-12 rounded-t-[50%] bg-cream"/>
        </section>

        <section className="container-page relative z-10 -mt-1 pb-16">
          <div className="grid gap-3 rounded-3xl border border-green-900/5 bg-white p-5 shadow-soft sm:grid-cols-2 lg:grid-cols-4 lg:p-7">
            {[{n:"One",l:"United community",i:Users},{n:"A better",l:"Future for children",i:GraduationCap},{n:"Clean",l:"Green surroundings",i:Sprout},{n:"Together",l:"Stronger tomorrow",i:HeartHandshake}].map(({n,l,i:Icon})=><div key={l} className="flex items-center gap-4 px-2 py-3"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-green-50 text-forest"><Icon size={22}/></span><div><p className="font-display text-xl font-extrabold text-forest">{n}</p><p className="text-xs text-stone-500">{l}</p></div></div>)}
          </div>
        </section>

        <section id="about" className="container-page scroll-mt-28 py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <img src={photo.village} alt="Green rural landscape" className="h-[390px] w-full rounded-[30px] object-cover"/>
              <div className="absolute -bottom-5 -right-3 rounded-2xl bg-white p-5 shadow-soft sm:right-5"><p className="font-display text-2xl font-extrabold text-forest">Our roots</p><p className="mt-1 text-xs text-stone-500">Our pride. Our future.</p></div>
            </div>
            <div><p className="section-kicker">Welcome to Kollivalasa</p><h2 className="mt-4 font-display text-4xl font-extrabold leading-tight text-stone-900 sm:text-5xl">A small place with <span className="text-leaf">big dreams.</span></h2><p className="mt-6 text-[15px] leading-8 text-stone-600">Kollivalasa is more than a place on the map. It is our home, our memories and the community we share. This digital platform brings residents, well-wishers and supporters together to create new opportunities for our village.</p><p className="mt-4 text-[15px] leading-8 text-stone-600">Our goal is to make village information accessible, share development activities transparently and invite everyone to contribute to a brighter future.</p><a href="#contact" className="mt-8 inline-flex items-center gap-2 font-bold text-forest">Know more about our village <ArrowRight size={17}/></a></div>
          </div>
        </section>

        <section id="development" className="scroll-mt-24 bg-white py-20 lg:py-24">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="section-kicker">Building a better tomorrow</p><h2 className="mt-3 font-display text-4xl font-extrabold text-stone-900 sm:text-5xl">Development <span className="text-leaf">in action.</span></h2><p className="mt-4 max-w-xl text-sm leading-7 text-stone-500">Explore the key areas where our community can work together to create lasting change.</p></div><a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-forest">Suggest a project <ArrowRight size={16}/></a></div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">{programs.map((p,i)=><motion.article key={p.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}} className="group overflow-hidden rounded-3xl border border-stone-100 bg-cream transition hover:-translate-y-1 hover:shadow-soft"><div className="relative h-52 overflow-hidden"><img src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/><span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-forest">{p.tag}</span></div><div className="p-6"><div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-green-100 text-forest"><p.icon size={21}/></span><span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold text-stone-500">{p.status}</span></div><h3 className="mt-5 font-display text-xl font-extrabold text-stone-900">{p.title}</h3><p className="mt-3 text-sm leading-6 text-stone-500">{p.desc}</p><a href="#contact" className="mt-6 inline-flex items-center gap-2 text-xs font-extrabold text-forest">Learn more <ArrowRight size={15}/></a></div></motion.article>)}</div>
          </div>
        </section>

        <section id="updates" className="container-page scroll-mt-24 py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div><p className="section-kicker">Stay connected</p><h2 className="mt-3 font-display text-4xl font-extrabold leading-tight text-stone-900 sm:text-5xl">What's happening <span className="text-leaf">in our village?</span></h2><p className="mt-5 text-sm leading-7 text-stone-500">The latest announcements, activities and stories from the Kollivalasa community.</p><a href="#contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-bold text-white">Share an update <Megaphone size={15}/></a></div>
            <div className="space-y-3">{updates.map((u)=><article key={u.title} className="flex gap-5 rounded-2xl border border-stone-200/70 bg-white p-5 transition hover:shadow-soft sm:p-6"><div className="h-fit min-w-[58px] rounded-xl bg-green-50 px-2 py-3 text-center"><p className="font-display text-2xl font-extrabold text-forest">{u.date}</p><p className="text-[9px] font-extrabold tracking-widest text-leaf">{u.month}</p></div><div className="flex-1"><p className="text-[10px] font-extrabold uppercase tracking-widest text-leaf">{u.type}</p><h3 className="mt-1 font-display text-lg font-extrabold text-stone-900">{u.title}</h3><p className="mt-2 text-sm leading-6 text-stone-500">{u.desc}</p></div><ChevronRight className="mt-1 hidden shrink-0 text-stone-400 sm:block"/></article>)}</div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-24 bg-[#edf2e9] py-20">
          <div className="container-page"><div className="text-center"><p className="section-kicker">Moments that bring us together</p><h2 className="mt-3 font-display text-4xl font-extrabold text-stone-900">Village <span className="text-leaf">moments.</span></h2><p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-stone-500">A glimpse of our community, traditions, celebrations and the work that shapes our future.</p></div><div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4"><img src={photo.village} alt="Village landscape" className="h-52 w-full rounded-2xl object-cover md:col-span-2 md:row-span-2 md:h-[430px]"/><img src={photo.event} alt="Community celebration" className="h-52 w-full rounded-2xl object-cover"/><img src={photo.school} alt="Education" className="h-52 w-full rounded-2xl object-cover"/><img src={photo.water} alt="Clean water" className="h-52 w-full rounded-2xl object-cover"/><img src={photo.road} alt="Development" className="h-52 w-full rounded-2xl object-cover"/></div><p className="mt-5 text-center text-[11px] text-stone-500">Demo gallery images – replace with actual Kollivalasa village photographs.</p></div>
        </section>

        <section id="donate" className="container-page scroll-mt-24 py-20 lg:py-24">
          <div className="relative overflow-hidden rounded-[32px] bg-forest px-7 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
            <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5"/><div className="absolute -bottom-28 right-48 h-64 w-64 rounded-full bg-green-400/10"/>
            <div className="relative grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center"><div><p className="text-xs font-extrabold uppercase tracking-[.2em] text-green-200">Your contribution matters</p><h2 className="mt-4 max-w-xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">Let's build a better Kollivalasa, <span className="text-[#b8e5a6]">together.</span></h2><p className="mt-5 max-w-lg text-sm leading-7 text-white/70">Your support can help bring meaningful development projects to life. Be a part of our village's journey.</p><div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold text-green-100"><span className="flex items-center gap-2"><HeartHandshake size={15}/> Community first</span><span className="flex items-center gap-2"><Leaf size={15}/> Transparent impact</span></div></div>
              <div className="rounded-3xl bg-white p-6 text-stone-900 shadow-2xl sm:p-7"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-green-50 text-forest"><HandHeart size={22}/></span><div><h3 className="font-display text-xl font-extrabold">Support village growth</h3><p className="text-xs text-stone-500">Choose a contribution amount</p></div></div><div className="mt-6 grid grid-cols-3 gap-2">{["500","1000","2500"].map(v=><button key={v} onClick={()=>setAmount(v)} className={`rounded-xl border px-2 py-3 text-sm font-extrabold transition ${amount===v?"border-forest bg-green-50 text-forest":"border-stone-200 text-stone-600 hover:border-green-600"}`}>₹{Number(v).toLocaleString("en-IN")}</button>)}</div><label className="mt-4 block text-xs font-bold text-stone-600">Selected amount (INR)</label><div className="mt-2 flex items-center rounded-xl border border-stone-200 px-4"><span className="font-bold text-stone-400">₹</span><input value={amount} onChange={e=>setAmount(e.target.value.replace(/\\D/g,""))} className="w-full bg-transparent px-3 py-3 text-sm font-bold outline-none" inputMode="numeric" aria-label="Donation amount"/></div><a href="#contact" className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-4 text-sm font-extrabold text-white transition hover:bg-green-800">I want to contribute <ArrowRight size={16}/></a><p className="mt-3 text-center text-[10px] leading-5 text-stone-400">Demo only. Add verified committee/bank details and a secure payment gateway before accepting donations.</p></div>
            </div>
          </div>
        </section>

        <section id="contact" className="container-page scroll-mt-24 pb-20">
          <div className="grid gap-8 rounded-3xl border border-stone-200 bg-white p-7 sm:p-10 lg:grid-cols-[1fr_1fr] lg:items-center"><div><p className="section-kicker">Be part of our journey</p><h2 className="mt-3 font-display text-3xl font-extrabold text-stone-900 sm:text-4xl">Have an idea for <span className="text-leaf">our village?</span></h2><p className="mt-4 max-w-lg text-sm leading-7 text-stone-500">Share a suggestion, volunteer for an initiative or connect with the village development team.</p></div><div className="grid gap-3 sm:grid-cols-2"><a href="mailto:hello@kollivalasa.org" className="flex items-center gap-3 rounded-2xl bg-cream p-5"><Mail className="text-forest"/><span><span className="block text-xs font-bold text-stone-800">Email us</span><span className="text-[11px] text-stone-500">Add official email</span></span></a><a href="tel:+910000000000" className="flex items-center gap-3 rounded-2xl bg-cream p-5"><Phone className="text-forest"/><span><span className="block text-xs font-bold text-stone-800">Call committee</span><span className="text-[11px] text-stone-500">Add official number</span></span></a></div></div>
        </section>
      </main>

      <footer className="bg-[#0b2819] py-12 text-white">
        <div className="container-page"><div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.4fr_1fr_1fr]"><div><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-green-100 text-forest"><Sprout size={22}/></span><span><span className="block font-display font-extrabold">Kollivalasa</span><span className="text-[9px] uppercase tracking-[.2em] text-green-200">Smart Village</span></span></div><p className="mt-5 max-w-sm text-sm leading-7 text-white/55">A community-powered platform to connect people, share progress and build a brighter future for our village.</p><div className="mt-5 flex gap-3"><a href="#" aria-label="Facebook" className="rounded-full bg-white/10 p-2.5 hover:bg-white/20"><Facebook size={16}/></a><a href="#" aria-label="Instagram" className="rounded-full bg-white/10 p-2.5 hover:bg-white/20"><Instagram size={16}/></a><a href="#" aria-label="YouTube" className="rounded-full bg-white/10 p-2.5 hover:bg-white/20"><Youtube size={16}/></a></div></div><div><h4 className="font-bold">Explore</h4><div className="mt-4 space-y-3 text-sm text-white/55">{["About","Development","Updates","Gallery"].map(x=><button key={x} onClick={()=>go(x)} className="block hover:text-white">{x}</button>)}</div></div><div><h4 className="font-bold">Our vision</h4><p className="mt-4 text-sm leading-7 text-white/55">A cleaner village. Better opportunities. Stronger community participation.</p><a href="#donate" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-green-200">Support development <ArrowRight size={15}/></a></div></div><div className="flex flex-col justify-between gap-3 pt-6 text-[11px] text-white/40 sm:flex-row"><p>© {new Date().getFullYear()} Kollivalasa Smart Village. Built with community spirit.</p><p>Designed for a connected village future.</p></div></div>
      </footer>
    </div>
  );
}
export default App;
