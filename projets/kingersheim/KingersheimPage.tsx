// Page projet « Kingersheim » – m+ architecture urbanisme
// React + Tailwind. Tout le contenu vient de kingersheim.json (même dossier).
// Les images sont servies depuis GitHub (raw.githubusercontent.com), aucun upload nécessaire.
// Header, « Les derniers projets », CTA et footer ne sont pas inclus : ce sont les sections globales du site.

import data from "./kingersheim.json";

type Img = { src: string; file: string; alt: string; fit: "cover" | "contain" } | null;
type Section =
  | { type: "content"; title: string; paragraphs: string[] }
  | { type: "gallery"; left: Img; right: Img; large: Img };

const C = {
  text: "#311F19",
  accent: "#A9764B",
  muted: "#6B6B72",
  body: "#4A4A50",
  dark: "#3B2418",
  quoteSub: "#CDB8A4",
  box: "#F6F3EF",
};

function Picture({ img, height }: { img: Img; height: string }) {
  if (!img) return null;
  const contain = img.fit === "contain";
  return (
    <div
      className={`w-full overflow-hidden rounded-md ${height}`}
      style={contain ? { background: C.box, padding: 20 } : undefined}
    >
      <img
        src={img.src}
        alt={img.alt}
        loading="lazy"
        className={`block h-full w-full ${contain ? "object-contain" : "object-cover"}`}
      />
    </div>
  );
}

function Caption({ children }: { children: string }) {
  return (
    <p className="mt-2.5 text-[13px]" style={{ color: C.muted }}>
      {children}
    </p>
  );
}

const wrap = "mx-auto w-full max-w-[1312px] px-6 md:px-11";

export default function KingersheimPage() {
  const sections = data.sections as Section[];

  return (
    <main style={{ color: C.text, fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
      {/* 1. Introduction */}
      <section className={`${wrap} pb-10 pt-[72px] text-center`}>
        <p className="mb-3.5 text-[13px]" style={{ color: C.accent }}>
          ● {data.intro.category}
        </p>
        <h1 className="mx-auto max-w-[900px] text-[36px] font-normal leading-[1.12] md:text-[52px]">
          {data.intro.title}
        </h1>
        <p className="mt-[18px] text-lg" style={{ color: C.muted }}>
          {data.subtitle}
        </p>
      </section>

      <div className={wrap}>
        <Picture img={data.intro.image as Img} height="h-[420px] md:h-[720px]" />
      </div>

      <section className={`${wrap} pb-[72px] pt-12`}>
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-4">
          {data.intro.infos.map((info) => (
            <div key={info.label} className={info.value.length > 60 ? "md:col-span-2" : undefined}>
              <p className="mb-1.5 text-xs uppercase tracking-[0.06em]" style={{ color: C.muted }}>
                {info.label}
              </p>
              <p className="text-[15px] leading-[1.45]">{info.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Citation */}
      <section className="px-6 py-24 text-center md:px-11" style={{ background: C.dark, color: "#F3E9DF" }}>
        <p
          className="mx-auto max-w-[860px] text-[28px] leading-[1.3] md:text-[36px]"
          style={{ fontFamily: "Joan, Georgia, serif" }}
        >
          {data.quote.text}
        </p>
        <p className="mx-auto mt-6 max-w-[680px] text-[15px] leading-[1.6]" style={{ color: C.quoteSub }}>
          {data.quote.subtext}
        </p>
      </section>

      {/* 3. Média */}
      <div className={`${wrap} pt-24`}>
        <Picture img={data.media.image as Img} height="h-[360px] md:h-[640px]" />
        <Caption>{data.media.caption}</Caption>
      </div>
      {data.media.fullWidthImage && (
        <div className={`${wrap} pt-3`}>
          <Picture img={data.media.fullWidthImage as Img} height="h-[420px] md:h-[720px]" />
        </div>
      )}

      {/* 4+. Sections contenu et galeries */}
      {sections.map((s, i) =>
        s.type === "content" ? (
          <section key={i} className={`${wrap} grid grid-cols-1 gap-10 pb-12 pt-24 md:grid-cols-3`}>
            <h2 className="m-0 text-[15px] font-normal" style={{ color: C.accent }}>
              {s.title}
            </h2>
            {s.paragraphs.map((p, j) => (
              <p
                key={j}
                className={`m-0 text-base leading-[1.65] ${s.paragraphs.length === 1 ? "md:col-span-2" : ""}`}
                style={{ color: C.body }}
              >
                {p}
              </p>
            ))}
          </section>
        ) : (
          <div key={i} className={`${wrap} pt-3`}>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {[s.left, s.right].map((img, j) =>
                img ? (
                  <div key={j}>
                    <Picture img={img} height="h-[320px] md:h-[480px]" />
                    <Caption>{img.alt}</Caption>
                  </div>
                ) : null
              )}
            </div>
            {s.large && (
              <div className="pt-3">
                <Picture img={s.large} height="h-[420px] md:h-[720px]" />
                <Caption>{s.large.alt}</Caption>
              </div>
            )}
          </div>
        )
      )}

      <div className="h-24" />
    </main>
  );
}
