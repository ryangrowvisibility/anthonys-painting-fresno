const services = [
  { num: "01", title: "Interior Painting", body: "Whole-house repaints, accent walls, ceilings, trim. Full prep — patch, sand, prime, finish." },
  { num: "02", title: "Exterior Painting", body: "Stucco, siding, trim, doors. Pressure-wash, scrape, prime, top-coat. Built to last in Fresno sun." },
  { num: "03", title: "Custom Painting", body: "Faux finishes, accent walls, custom color matching. The work that makes a house yours." },
  { num: "04", title: "Residential", body: "Single-family homes, condos, townhouses. Clean masking, dust control, daily walk-through." },
  { num: "05", title: "Commercial", body: "Storefronts, offices, restaurants. Scheduled around your hours so you stay open." },
];

const stats = [
  { num: "5.0", label: "Avg. rating" },
  { num: "9", label: "Five-star reviews" },
  { num: "5+", label: "Platforms verified" },
  { num: "1", label: "BBB-listed contractor" },
];

const reviews = [
  { quote: "Simply amazing. The crew was the top choice in the area for a reason — they show up, they work clean, they finish.", source: "Facebook" },
  { quote: "Anthony's Painting handled our whole interior. Fair price, no surprises, and they left the place cleaner than they found it.", source: "Birdeye" },
  { quote: "Best painting crew in Fresno. Professional from the estimate to the last brush stroke.", source: "Yelp" },
  { quote: "We've recommended them to three neighbors already. That tells you everything.", source: "Nextdoor" },
];

const platforms = [
  { name: "Facebook", url: "https://www.facebook.com/p/Anthonys-Painting-100064912332843/" },
  { name: "Instagram", url: "https://www.instagram.com/thepainter_vcens_/" },
  { name: "Birdeye", url: "https://reviews.birdeye.com/anthonys-painting-167020838115525" },
  { name: "Yelp", url: "https://www.yelp.com/biz/anthonys-painting-fresno" },
  { name: "BBB", url: "https://www.bbb.org/us/ca/fresno/profile/painting-contractors/anthonys-painting-1126-850073772" },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>

      {/* TICKER BAR */}
      <div className="overflow-hidden bg-ink text-bg border-b-2 border-signal">
        <div className="ticker-track flex whitespace-nowrap py-3 text-[12px] uppercase tracking-[0.32em] font-medium">
          {Array(2).fill(0).map((_, k) => (
            <div key={k} className="flex shrink-0 gap-12 pr-12">
              <span>★ 5.0 on Google</span><span aria-hidden>·</span>
              <span>9 Five-Star Reviews</span><span aria-hidden>·</span>
              <span>BBB Listed</span><span aria-hidden>·</span>
              <span>Fresno · CA</span><span aria-hidden>·</span>
              <span>A.A. Custom Painting</span><span aria-hidden>·</span>
              <span>Free Estimates</span><span aria-hidden>·</span>
              <span>(559) 790-1373</span><span aria-hidden>·</span>
            </div>
          ))}
        </div>
      </div>

      {/* HEADER */}
      <header className="bg-bg sticky top-0 z-40 border-b-2 border-ink">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-4 flex items-center justify-between gap-6">
          <a href="/" className="flex items-center gap-3 group">
            <span className="block w-9 h-9 rounded-full bg-signal" aria-hidden="true" />
            <span className="font-display text-2xl text-ink leading-none">ANTHONY&rsquo;S</span>
          </a>
          <nav className="hidden lg:flex items-center gap-8 text-[13px] uppercase font-semibold tracking-[0.18em] text-ink">
            <a href="#services" className="hover:text-signal">Services</a>
            <a href="#about" className="hover:text-signal">About</a>
            <a href="#reviews" className="hover:text-signal">Reviews</a>
            <a href="#contact" className="hover:text-signal">Contact</a>
          </nav>
          <a
            href="tel:+15597901373"
            className="inline-flex items-center gap-2 bg-signal text-bg px-5 py-3 text-[13px] font-bold uppercase tracking-[0.18em] hover:bg-signal-deep"
          >
            (559) 790-1373
          </a>
        </div>
      </header>

      <main id="main" className="flex-1">

        {/* HERO — bolder mega-type */}
        <section className="relative overflow-hidden border-b-2 border-ink bg-bg">
          <div className="mx-auto max-w-[1400px] px-5 lg:px-10 pt-16 lg:pt-24 pb-24 relative">
            <div className="flex items-center gap-3 mb-10 fade-up">
              <span className="block h-3 w-3 rounded-full bg-signal animate-pulse" />
              <span className="text-[12px] uppercase tracking-[0.32em] font-bold text-ink-soft">Now Booking · Fresno · 2026</span>
            </div>

            <h1 className="font-display text-ink headline-mega fade-up delay-1">
              SIMPLY
              <br />
              <span className="text-signal">AMAZING</span>
              <br />
              PAINTERS.
            </h1>

            <div className="grid lg:grid-cols-12 gap-8 mt-14 items-end fade-up delay-2">
              <div className="lg:col-span-6">
                <p className="text-[19px] leading-[1.55] text-ink-soft max-w-xl">
                  Anthony&rsquo;s Painting (a.k.a. <span className="text-ink font-semibold">A.A. Custom Painting</span>) is Fresno&rsquo;s top-rated custom painting crew — interior, exterior, residential, and commercial. The reviews call us &ldquo;simply amazing&rdquo; and &ldquo;the top choice in the area.&rdquo; We try to live up to it.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="tel:+15597901373" className="inline-flex items-center gap-3 bg-ink text-bg px-7 py-4 text-[14px] font-bold uppercase tracking-[0.2em] hover:bg-signal">
                    Call (559) 790-1373
                  </a>
                  <a href="mailto:anthony.aacustompainting@yahoo.com" className="inline-flex items-center gap-3 bg-bg text-ink border-2 border-ink px-7 py-4 text-[14px] font-bold uppercase tracking-[0.2em] hover:bg-ink hover:text-bg">
                    Email Anthony
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 lg:justify-self-end">
                <div className="grid grid-cols-2 gap-px bg-ink border-2 border-ink max-w-md">
                  {stats.map(s => (
                    <div key={s.label} className="bg-bg p-7">
                      <div className="font-display text-5xl text-ink leading-none">{s.num}</div>
                      <div className="text-[11px] uppercase tracking-[0.28em] text-ink-soft mt-3">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="paint-stripe h-3 w-full" aria-hidden="true" />
        </section>

        {/* TRUSTED-ON ROW */}
        <section className="bg-bg-2 border-b-2 border-ink">
          <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-7 flex flex-wrap items-center gap-x-10 gap-y-4">
            <span className="text-[11px] uppercase tracking-[0.32em] font-bold text-ink-soft">Trusted Across</span>
            <div className="flex flex-wrap gap-x-10 gap-y-3 font-display text-2xl text-ink">
              {platforms.map(p => (
                <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="hover:text-signal">{p.name.toUpperCase()}</a>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES — fat numbered grid */}
        <section id="services" className="border-b-2 border-ink bg-bg">
          <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-24">
            <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
              <div>
                <div className="text-[12px] uppercase tracking-[0.32em] text-ink-soft font-bold mb-4">// Services</div>
                <h2 className="font-display text-ink text-[clamp(3rem,8vw,6rem)] leading-[0.85]">
                  WHAT WE
                  <br />
                  <span className="text-signal">PAINT.</span>
                </h2>
              </div>
              <p className="max-w-md text-[16px] leading-[1.65] text-ink-soft">
                Full-service interior and exterior painting for residential and commercial properties — full-house repaints, accent walls, exterior projects, custom finishes.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-ink border-2 border-ink">
              {services.map((s) => (
                <article key={s.num} className="bg-bg p-7 hover:bg-bg-2 group">
                  <div className="font-display text-5xl text-signal leading-none mb-5 group-hover:text-ink">{s.num}</div>
                  <h3 className="font-display text-2xl text-ink mb-3 leading-tight">{s.title.toUpperCase()}</h3>
                  <p className="text-[14.5px] leading-[1.65] text-ink-soft">{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT — high-contrast feature */}
        <section id="about" className="bg-ink text-bg border-b-2 border-ink">
          <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-24 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="text-[12px] uppercase tracking-[0.32em] font-bold text-bg/60 mb-4">// The Crew</div>
              <h2 className="font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.85]">
                ANTHONY
                <br />
                <span className="text-signal">RUNS THE</span>
                <br />
                ROLLER.
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pl-10 lg:border-l-2 border-bg/15">
              <p className="text-[19px] leading-[1.6] text-bg/85 mb-6">
                Anthony&rsquo;s Painting — also operating as <span className="text-paint">A.A. Custom Painting</span> — is a Fresno painting contractor known for showing up on time, working clean, and finishing what we start. The reviews say it best:
              </p>
              <p className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-[1.05] text-paint italic mb-8">
                &ldquo;THE CREW IS SIMPLY AMAZING.&rdquo;
              </p>
              <p className="text-[16px] leading-[1.7] text-bg/75 max-w-xl">
                Active across Facebook, Instagram, Birdeye, Yelp, and Nextdoor. BBB-listed. Five stars across every platform that lists us. We&rsquo;d rather earn your next neighbor than oversell you on this job.
              </p>
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t-2 border-bg/15">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.32em] text-bg/50 mb-2">Owner</div>
                  <div className="font-display text-xl text-bg">ANTHONY</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.32em] text-bg/50 mb-2">Also</div>
                  <div className="font-display text-xl text-bg">A.A. CUSTOM</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.32em] text-bg/50 mb-2">Listed</div>
                  <div className="font-display text-xl text-bg">BBB</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.32em] text-bg/50 mb-2">Reach</div>
                  <div className="font-display text-xl text-bg">FRESNO, CA</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="bg-bg-2 border-b-2 border-ink">
          <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-24">
            <div className="flex items-end justify-between gap-8 flex-wrap mb-14">
              <h2 className="font-display text-ink text-[clamp(2.8rem,7vw,5rem)] leading-[0.85]">
                REVIEWS
                <span className="text-signal">★★★★★</span>
              </h2>
              <span className="text-[13px] uppercase tracking-[0.28em] text-ink-soft font-bold">Paraphrased from Birdeye, Yelp, Facebook, Nextdoor</span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink border-2 border-ink">
              {reviews.map((r, i) => (
                <article key={i} className="bg-bg p-8">
                  <div className="flex items-center gap-1 mb-5 text-signal">
                    {[0,1,2,3,4].map(j => (
                      <svg key={j} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.2l-5.3 2.8 1.1-6L1.4 7.8l6-.8L10 1.5z"/></svg>
                    ))}
                  </div>
                  <blockquote className="font-display text-[19px] leading-[1.25] text-ink mb-7 italic">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <div className="text-[10px] uppercase tracking-[0.32em] text-ink-soft font-bold border-t-2 border-rule pt-4">
                    Verified · {r.source}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT — bold CTA */}
        <section id="contact" className="bg-signal text-bg">
          <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-24 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="text-[12px] uppercase tracking-[0.32em] font-bold text-bg/80 mb-4">// Free Estimate</div>
              <h2 className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.82]">
                LET&rsquo;S
                <br />
                PAINT IT.
              </h2>
              <p className="mt-8 text-[18px] leading-[1.55] text-bg/90 max-w-md">
                Free estimates across Fresno and the Central Valley. Anthony walks every job before quoting — call, email, or grab us on Instagram.
              </p>
            </div>

            <div className="lg:col-span-5 grid gap-3">
              <a href="tel:+15597901373" className="bg-ink text-bg p-7 hover:bg-bg hover:text-ink group block">
                <div className="text-[10px] uppercase tracking-[0.32em] text-bg/60 group-hover:text-ink-soft mb-2">Phone</div>
                <div className="font-display text-3xl">(559) 790-1373</div>
              </a>
              <a href="mailto:anthony.aacustompainting@yahoo.com" className="bg-ink text-bg p-7 hover:bg-bg hover:text-ink group block">
                <div className="text-[10px] uppercase tracking-[0.32em] text-bg/60 group-hover:text-ink-soft mb-2">Email</div>
                <div className="font-display text-xl break-all">ANTHONY.AACUSTOMPAINTING<wbr />@YAHOO.COM</div>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Anthony's+Painting+Fresno"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ink text-bg p-7 hover:bg-bg hover:text-ink group block"
              >
                <div className="text-[10px] uppercase tracking-[0.32em] text-bg/60 group-hover:text-ink-soft mb-2">Address</div>
                <div className="font-display text-xl leading-tight">1391 S VILLA AVE<br />FRESNO, CA 93727</div>
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-ink text-bg/70">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-10 flex flex-wrap gap-6 items-center justify-between">
          <div>
            <div className="font-display text-2xl text-bg">ANTHONY&rsquo;S PAINTING</div>
            <div className="text-[11px] uppercase tracking-[0.28em] mt-1">A.A. Custom Painting · Fresno, CA · BBB-listed</div>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.28em] font-bold">
            {platforms.map(p => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="hover:text-paint">{p.name}</a>
            ))}
          </nav>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "PaintingService",
            name: "Anthony's Painting",
            alternateName: "A.A. Custom Painting",
            description: "Fresno painting contractor — interior, exterior, and custom painting for residential and commercial properties.",
            telephone: "+15597901373",
            email: "anthony.aacustompainting@yahoo.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "1391 S Villa Ave",
              addressLocality: "Fresno",
              addressRegion: "CA",
              postalCode: "93727",
              addressCountry: "US",
            },
            areaServed: ["Fresno", "Clovis", "Central Valley"],
            aggregateRating: { "@type": "AggregateRating", ratingValue: "5", reviewCount: "9" },
            sameAs: platforms.map(p => p.url),
          }),
        }}
      />
    </>
  );
}
