// Page projet « Kingersheim » – m+ architecture urbanisme
// React + Tailwind. Tout le contenu vient de kingersheim.json (même dossier).
// Les blocs reprennent ceux du CMS du site (Fiche projet, Citation et introduction,
// Vidéo du projet, Texte + chiffres clés, Croquis, Plans et coupe, Galerie photos).
// Navigation, « Les derniers projets », CTA et footer sont globaux : non inclus ici.

import data from "./kingersheim.json";

type Img = { src: string; file: string; alt: string; caption: string; fit: "cover" | "contain" };
type Block =
  | { block: "Fiche projet"; items: { label: string; value: string }[] }
  | { block: "Citation et introduction"; quote: string; intro: string }
  | { block: "Vidéo du projet"; video: string | null; images: Img[] }
  | { block: "Texte"; title: string; paragraphs: string[]; chiffres: { value: string; label: string }[] }
  | { block: "Croquis" | "Plans et coupe" | "Galerie photos"; images: Img[] };

const C = { text: "#311F19", accent: "#A9764B", muted: "#6B6B72", body: "#4A4A50", box: "#F6F3EF" };
const wrap = "mx-auto w-full max-w-[1312px] px-6 md:px-11";

function Picture({ img, h, caption = true }: { img: Img; h: string; caption?: boolean }) {
  const contain = img.fit === "contain";
  return (
    <figure className="m-0">
      <div className={`w-full overflow-hidden rounded-md ${h}`} style={contain ? { background: C.box, padding: 16 } : undefined}>
        <img src={img.src} alt={img.alt} loading="lazy" className={`block h-full w-full ${contain ? "object-contain" : "object-cover"}`} />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-[13px]" style={{ color: C.muted }}>
          {img.caption}
        </figcaption>
      )}
    </figure>
  );
}

function SectionTitle({ children }: { children: string }) {
  return <h2 className="mb-8 text-[28px] font-normal md:text-[34px]">{children}</h2>;
}

function renderBlock(b: Block, i: number) {
  switch (b.block) {
    case "Fiche projet":
      return (
        <section key={i} className={`${wrap} pb-16 pt-12`}>
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-4">
            {b.items.map((it) => (
              <div key={it.label} className={it.value.length > 60 ? "md:col-span-2" : undefined}>
                <p className="mb-1.5 text-xs uppercase tracking-[0.06em]" style={{ color: C.muted }}>{it.label}</p>
                <p className="text-[15px] leading-[1.45]">{it.value}</p>
              </div>
            ))}
          </div>
        </section>
      );
    case "Citation et introduction":
      return (
        <section key={i} className={`${wrap} py-20`}>
          <p className="max-w-[900px] text-[28px] leading-[1.3] md:text-[36px]" style={{ fontFamily: "Joan, Georgia, serif" }}>
            {b.quote}
          </p>
          <p className="mt-6 max-w-[680px] text-base italic leading-[1.6]" style={{ color: C.body }}>{b.intro}</p>
        </section>
      );
    case "Vidéo du projet":
      return (
        <section key={i} className={`${wrap} flex flex-col gap-3 pt-8`}>
          {b.images.map((img) => <Picture key={img.file} img={img} h="h-[360px] md:h-[640px]" />)}
        </section>
      );
    case "Texte":
      return (
        <section key={i} className={`${wrap} pb-8 pt-24`}>
          <div className="max-w-[760px]">
            <h2 className="mb-6 text-[15px] font-normal" style={{ color: C.accent }}>{b.title}</h2>
            {b.paragraphs.map((p, j) => (
              <p key={j} className="mb-4 text-base leading-[1.65]" style={{ color: C.body }}>{p}</p>
            ))}
          </div>
          {b.chiffres.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-12">
              {b.chiffres.map((c) => (
                <div key={c.label}>
                  <p className="text-[40px] leading-none">{c.value}</p>
                  <p className="mt-2 text-sm" style={{ color: C.muted }}>{c.label}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      );
    case "Croquis":
    case "Plans et coupe":
      return (
        <section key={i} className={`${wrap} pt-24`}>
          <SectionTitle>{b.block}</SectionTitle>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {b.images.map((img) => <Picture key={img.file} img={img} h="h-[220px] md:h-[280px]" />)}
          </div>
        </section>
      );
    case "Galerie photos":
      return (
        <section key={i} className={`${wrap} pt-24`}>
          <SectionTitle>Galerie photos</SectionTitle>
          <div className={`grid grid-cols-1 gap-3 ${b.images.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {b.images.map((img) => <Picture key={img.file} img={img} h="h-[360px] md:h-[520px]" />)}
          </div>
        </section>
      );
  }
}

export default function KingersheimPage() {
  return (
    <main style={{ color: C.text, fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
      <section className={`${wrap} pb-10 pt-[72px]`}>
        <p className="mb-3.5 text-[13px]" style={{ color: C.accent }}>{data.header.etiquette}</p>
        <h1 className="max-w-[900px] text-[36px] font-normal leading-[1.12] md:text-[52px]">{data.header.titre}</h1>
      </section>
      <div className={wrap}>
        <Picture img={data.header.image as Img} h="h-[420px] md:h-[720px]" caption={false} />
      </div>
      {(data.blocks as Block[]).map(renderBlock)}
      <div className="h-24" />
    </main>
  );
}
