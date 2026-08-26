import Image from "next/image";
import { Radar } from "@/components/Radar";
import { OptinForm } from "@/components/OptinForm";
import { RevealObserver } from "@/components/Reveal";

const SECTORES = [
  "IA",
  "Ecommerce",
  "Logística",
  "Suplementación",
  "Trazabilidad industrial",
  "Marcaje industrial",
  "Fábrica de tintas",
  "CBD",
  "Bolsa",
  "Cripto & Blockchain",
  "Hostelería",
];

const RECIBES = [
  {
    t: "Las oportunidades que llegan a mi mesa",
    d: "y qué decido con cada una. Cuáles cojo, cuáles descarto, y por qué.",
  },
  {
    t: "Dónde estoy metiendo mi dinero",
    d: "ahora mismo, con el razonamiento entero. No dónde “podrías” meterlo tú.",
  },
  {
    t: "Los riesgos y las cagadas",
    d: "con la cifra de lo que costaron. Aquí también se cuenta dónde se pierde dinero, porque yo lo he perdido.",
  },
  {
    t: "Explicado en cristiano",
    d: "sin palabras de inversión que no entiende nadie.",
  },
];

export default function Home() {
  return (
    <>
      <RevealObserver />

      {/* ── Barra superior ─────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-cream/10 bg-navy/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="display text-sm tracking-tight sm:text-base">
            Javier Gordoncillo
          </a>
          <div className="flex items-center gap-3">
            <span className="eyebrow hidden text-cream/60 sm:inline">Newsletter · Gratis</span>
            <a href="#radar" className="btn-yellow rounded-lg px-4 py-2 text-xs sm:text-sm">
              Quiero el radar
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="grain relative overflow-hidden">
          {/* Halos de color de marca */}
          <div className="pointer-events-none absolute -left-40 top-10 size-[34rem] rounded-full bg-navy-3/40 blur-3xl" />
          <div className="pointer-events-none absolute -right-52 -top-32 size-[38rem] rounded-full bg-yellow/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pb-24 lg:pt-20">
            <div>
              <p className="eyebrow text-yellow">La newsletter de Javier Gordoncillo · Gratis</p>

              <h1 className="display mt-5 text-[2.75rem] sm:text-6xl lg:text-7xl">
                Tengo <span className="mark">14 empresas</span>.
                <br />
                Cada semana te enseño lo que veo{" "}
                <em className="not-italic text-yellow">desde dentro</em>.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
                Qué oportunidades llegan a mi mesa, en qué estoy metiendo dinero y qué me está
                costando. Sin promesas de cifras, sin teoría de nadie que no se juegue lo suyo.
              </p>

              {/* Pruebas rápidas */}
              <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-cream/10 pt-6 sm:gap-4">
                <div>
                  <dt className="eyebrow text-cream/50">Empresas</dt>
                  <dd className="display mt-1 text-3xl sm:text-4xl">14</dd>
                </div>
                <div>
                  <dt className="eyebrow text-cream/50">Mejor día</dt>
                  <dd className="display mt-1 text-3xl text-yellow sm:text-4xl">+1,2M€</dd>
                </div>
                <div>
                  <dt className="eyebrow text-cream/50">Naves quemadas</dt>
                  <dd className="display mt-1 text-3xl sm:text-4xl">2</dd>
                </div>
              </dl>
            </div>

            {/* Tarjeta del Radar + formulario */}
            <div id="radar" className="relative scroll-mt-24">
              <div className="absolute -inset-1 rounded-[1.75rem] bg-gradient-to-b from-yellow/40 via-yellow/5 to-transparent blur-sm" />
              <div className="relative rounded-3xl border border-cream/15 bg-navy-2/40 p-5 shadow-2xl shadow-black/40 backdrop-blur sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow text-yellow">Al apuntarte recibes gratis</p>
                    <h2 className="display mt-2 text-4xl sm:text-5xl">EL RADAR</h2>
                  </div>
                  <Radar className="w-20 shrink-0 sm:w-28" hideLabel />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-cream/80">
                  Los <strong className="text-cream">3 sectores donde estoy invirtiendo ahora mismo</strong>,
                  con el razonamiento entero y los riesgos incluidos.
                </p>
                <p className="mt-2 text-xs text-cream/55">
                  Aquí no hay promesas de “tanto al mes” ni cursos escondidos. Si un día hay algo
                  que comprar, te lo diré en la primera línea.
                </p>

                <div className="mt-6">
                  <OptinForm id="hero" />
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* ── TICKER de sectores ───────────────────────────────── */}
        <div className="overflow-hidden border-y border-yellow/30 bg-yellow py-3 text-navy">
          <div className="ticker flex w-max gap-10 whitespace-nowrap">
            {[...SECTORES, ...SECTORES].map((s, i) => (
              <span key={i} className="eyebrow flex items-center gap-10 text-[0.7rem]">
                {s}
                <span aria-hidden className="size-1.5 rounded-full bg-navy" />
              </span>
            ))}
          </div>
        </div>

        {/* ── LAS DOS PARTES: libro de cuentas ─────────────────── */}
        <section className="relative mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <div className="reveal max-w-2xl">
            <p className="eyebrow text-yellow">Te cuento las dos partes a propósito</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">
              De la primera te habla todo internet.
              <br />
              <span className="text-cream/50">De la segunda no te habla nadie.</span>
            </h2>
            <p className="mt-5 text-cream/75">
              Y ahí es donde está lo que vale: todo lo que te mande lo he pagado antes yo, con
              dinero o con cicatrices.
            </p>
          </div>

          <div className="reveal mt-12 grid gap-px overflow-hidden rounded-2xl border border-cream/15 bg-cream/15 md:grid-cols-2">
            {/* HABER */}
            <div className="bg-navy p-7 sm:p-9">
              <p className="eyebrow flex items-center justify-between text-yellow">
                Haber <span className="font-sans text-cream/40 normal-case tracking-normal">lo que salió bien</span>
              </p>
              <ul className="mt-6 divide-y divide-cream/10">
                <Row big="14" label="empresas montadas" sub="IA, ecommerce, logística, suplementación, tintas, CBD…" />
                <Row big="+1.200.000 €" label="en un solo día" sub="en bolsa, como broker profesional" yellow />
                <Row big="Máster" label="Cripto y Blockchain" sub="Universidad de Deusto" />
              </ul>
            </div>
            {/* DEBE */}
            <div className="bg-navy-2/40 p-7 sm:p-9">
              <p className="eyebrow flex items-center justify-between text-cream/70">
                Debe <span className="font-sans text-cream/40 normal-case tracking-normal">lo que costó</span>
              </p>
              <ul className="mt-6 divide-y divide-cream/10">
                <Row big="1" label="empresa entera perdida" sub="porque mi propio socio me robaba" />
                <Row big="2" label="naves quemadas" sub="una en LATAM y otra en Galicia" />
                <Row big="1" label="empresa que pierde dinero" sub="ahora mismo, todos los meses" />
              </ul>
            </div>
          </div>
        </section>

        {/* ── QUIÉN ES ─────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-cream text-navy">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-28">
            <div className="reveal relative order-2 lg:order-1">
              <div className="grid grid-cols-[1.4fr_1fr] gap-4">
                <div className="relative row-span-2 aspect-[3/4] -rotate-1 overflow-hidden rounded-2xl shadow-xl shadow-navy/20">
                  <Image
                    src="/img/javier-retrato.png"
                    alt="Javier Gordoncillo, retrato en el puerto"
                    fill
                    sizes="(min-width:1024px) 26vw, 55vw"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="relative aspect-[3/4] rotate-2 overflow-hidden rounded-2xl shadow-xl shadow-navy/20">
                  <Image
                    src="/img/javier-barco.png"
                    alt="Javier Gordoncillo en el puerto, junto a un barco"
                    fill
                    sizes="(min-width:1024px) 18vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[3/4] -rotate-2 overflow-hidden rounded-2xl shadow-xl shadow-navy/20">
                  <Image
                    src="/img/javier-coche.png"
                    alt="Javier Gordoncillo señalando su coche"
                    fill
                    sizes="(min-width:1024px) 18vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-navy px-4 py-2 shadow-lg">
                <span className="eyebrow text-yellow">Logroño → 14 empresas</span>
              </div>
            </div>

            <div className="reveal order-1 lg:order-2">
              <p className="eyebrow text-navy-3">Quién te escribe</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">
                No soy un coach. No vivo de decirte{" "}
                <span className="whitespace-nowrap">“cree en ti”</span>.
                <br />
                <span className="mark">Vivo de mis empresas.</span>
              </h2>
              <div className="mt-6 space-y-4 text-navy/80">
                <p>
                  Empecé con veintipocos años llevando bares de música en Logroño. Sin dinero, sin
                  contactos y sin nadie que me abriera una puerta. Por el camino perdí una empresa
                  entera porque mi propio socio me robaba.
                </p>
                <p>
                  Seguí. Hoy soy broker profesional, con máster en Cripto y Blockchain por la
                  Universidad de Deusto. Tengo <strong>14 empresas</strong> montadas y he ganado{" "}
                  <strong>+1.200.000 €</strong> en un solo día en bolsa. También se me han quemado dos
                  naves y ahora mismo tengo una empresa que pierde dinero todos los meses.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── QUÉ VAS A RECIBIR ────────────────────────────────── */}
        <section className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <div className="reveal">
            <p className="eyebrow text-yellow">Qué vas a recibir</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">
              Cada semana, un correo directo con:
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {RECIBES.map((r) => (
              <article
                key={r.t}
                className="reveal rounded-2xl border border-cream/12 bg-cream/[0.03] p-6 transition-colors hover:border-yellow/50 hover:bg-cream/[0.05]"
              >
                <h3 className="display text-2xl leading-tight">{r.t}</h3>
                <p className="mt-3 text-cream/70">{r.d}</p>
              </article>
            ))}

            {/* La llamada: el ítem que rompe el patrón */}
            <article className="reveal relative overflow-hidden rounded-2xl bg-yellow p-6 text-navy md:col-span-2">
              <div className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full border-[14px] border-navy/10" />
              <div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
                <div className="display text-6xl leading-none sm:text-7xl">
                  4<span className="text-2xl align-top">/mes</span>
                </div>
                <div>
                  <h3 className="display text-2xl leading-tight sm:text-3xl">
                    Y si me cuentas tu situación al entrar, puedes acabar conmigo al teléfono.
                  </h3>
                  <p className="mt-3 text-navy/80">
                    Cada mes llamo personalmente a 4 personas de la lista. Quince minutos, tu caso y
                    mi criterio. Sin venderte nada.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ── CTA FINAL ────────────────────────────────────────── */}
        <section className="grain relative overflow-hidden border-t border-cream/10">
          <div className="pointer-events-none absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy-3/40 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-28">
            <div className="reveal">
              <Radar className="w-40 sm:w-52" />
              <h2 className="display mt-8 text-5xl sm:text-6xl">
                QUIERO
                <br />
                EL RADAR
              </h2>
              <p className="mt-5 max-w-md text-cream/75">
                <strong className="text-cream">Al apuntarte te llevas gratis</strong>: los 3 sectores
                donde estoy invirtiendo ahora mismo, con los riesgos incluidos.
              </p>
              <p className="mt-3 text-cream/60">
                Es gratis y te puedes borrar cuando quieras. Pero{" "}
                <span className="mark font-semibold text-cream">el que entra, se queda.</span>
              </p>
            </div>
            <div className="reveal rounded-3xl border border-cream/15 bg-navy-2/40 p-6 backdrop-blur sm:p-8">
              <OptinForm id="final" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-cream/50 sm:flex-row">
          <span>© {new Date().getFullYear()} Javier Gordoncillo</span>
          <nav className="flex gap-5">
            <a href="/privacidad" className="hover:text-cream">Política de privacidad</a>
            <a href="/aviso-legal" className="hover:text-cream">Aviso legal</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

function Row({
  big,
  label,
  sub,
  yellow = false,
}: {
  big: string;
  label: string;
  sub: string;
  yellow?: boolean;
}) {
  return (
    <li className="flex items-baseline gap-4 py-4">
      <span className={`display shrink-0 text-2xl sm:text-3xl ${yellow ? "text-yellow" : ""}`}>{big}</span>
      <span>
        <span className="block font-semibold">{label}</span>
        <span className="block text-sm text-cream/55">{sub}</span>
      </span>
    </li>
  );
}
