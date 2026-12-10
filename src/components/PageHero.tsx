

type Props = { eyebrow: string; title: string; description: string; image?: string };

export default function PageHero({ eyebrow, title, description, image }: Props) {
    return <section className="relative isolate overflow-hidden bg-forest text-white">
        {image && <div className="absolute inset-0 -z-20 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${image})` }} />}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#092b1b]/95 via-[#0b3823]/80 to-[#0b3823]/50" />
        <div className="container-page py-20 md:py-28"><p className="text-xs font-extrabold uppercase tracking-[.2em] text-green-200">{eyebrow}</p><h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-6xl">{title}</h1><p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">{description}</p></div></section>
}
