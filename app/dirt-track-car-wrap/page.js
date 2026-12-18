import Image from 'next/image';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import styles from '../portfolio/page.module.css';

const TITLE = 'Dirt Track Race Car Wrap & Helmet — Concept | Ironwood Creative Studio';
const DESCRIPTION =
  'A black, orange, and purple race car livery for dirt track racing, shown from four angles with a matching helmet. Concept work by Joshua Mitchell, Ironwood Creative Studio.';

export const metadata = {
  metadataBase: new URL('https://ironwoodcreativestudio.shop'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/dirt-track-car-wrap' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/dirt-track-car-wrap',
    type: 'website',
    images: [
      {
        url: '/images/dirt-track/wrap-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Black, orange, and purple dirt track race car wrap, front three-quarter view',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/dirt-track/wrap-og.jpg'],
  },
};

function Shot({ src, alt, width, height, caption, priority, maxWidth }) {
  return (
    <figure className={styles.shot} style={maxWidth ? { maxWidth } : undefined}>
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${alt}`}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 1100px) 100vw, 1100px"
          priority={priority}
          style={{ width: '100%', height: 'auto' }}
        />
      </a>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function DirtTrackCarWrapPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <section className={styles.intro}>
          <div className={styles.container}>
            <p className={styles.kicker}>Concept · Vehicle graphics</p>
            <h1>Dirt Track Race Car Wrap &amp; Helmet</h1>
            <p className={styles.lede}>
              A full livery for a dirt track race car, built around black,
              orange, and purple, with a matching helmet. Shown from four
              angles so the design is judged as a wrap on a car, not as a flat
              graphic.
            </p>
            <div className={styles.jump}>
              <Link href="/portfolio">&larr; Back to the portfolio</Link>
              <a href="#views">Four views</a>
              <a href="#helmet">Matching helmet</a>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <Shot
              src="/images/dirt-track/wrap-front-quarter.jpg"
              alt="Dirt track race car with a black, orange, and purple wrap of lightning bolts, heartbeat lines, and chevron stripes, shown from the front three-quarter view"
              width={1600}
              height={893}
              priority
              caption="Front three-quarter view: black base, orange and purple lightning bolts, heartbeat lines, and chevron stripes."
            />
            <p className={styles.note}>
              Concept project. The sponsor names on these cars are
              placeholders, not real clients. Renders are AI-assisted and
              art-directed by me; the design direction, palette, and layout
              are mine.
            </p>

            <div className={styles.three}>
              <div>
                <h3>The look</h3>
                <p>A black base lets the orange and purple read from the grandstands and under the lights. Lightning bolts and chevron stripes push the eye forward; heartbeat lines run along the body like a pulse.</p>
              </div>
              <div>
                <h3>The system</h3>
                <p>One livery, flexed across angles and car numbers: front, rear, and three-quarter views, with #88 and #11 versions and open sponsor panels a team can fill.</p>
              </div>
              <div>
                <h3>The extras</h3>
                <p>A helmet built from the same palette and graphics so the driver and the car look like one team in the pits and on the track.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="views" className={`${styles.section} ${styles.alt}`}>
          <div className={styles.container}>
            <p className={styles.step}>01 · Four views</p>
            <h2>Same livery, every angle.</h2>
            <p className={styles.body}>
              A wrap has to work from every side a spectator, a photographer,
              or a pit crew will see. These views show how the graphics wrap
              the body and where sponsors fit.
            </p>
            <div className={styles.two}>
              <Shot
                src="/images/dirt-track/wrap-front.jpg"
                alt="Front view of the black, orange, and purple dirt track race car wrap"
                width={1600}
                height={893}
                caption="Straight-on front view: the nose graphics and lightning bolts."
              />
              <Shot
                src="/images/dirt-track/wrap-front-11.jpg"
                alt="Front three-quarter view of the race car wrap with the number 11 and blank sponsor panels"
                width={1600}
                height={893}
                caption="Number 11 version with blank sponsor panels, ready for a team's partners."
              />
              <Shot
                src="/images/dirt-track/wrap-rear-88.jpg"
                alt="Rear three-quarter view of the race car wrap with the number 88 and sponsor decals for Elk River Towing, Summit Electric, and Iron Ridge Tire"
                width={1600}
                height={893}
                caption="Number 88 version with placeholder sponsor decals (Elk River Towing, Summit Electric, Iron Ridge Tire) to show how partner logos sit on the wrap."
              />
              <Shot
                src="/images/dirt-track/wrap-rear-clean.jpg"
                alt="Rear three-quarter view of the race car wrap with no sponsor decals"
                width={1600}
                height={893}
                caption="Rear three-quarter view with no sponsors, showing the wrap on its own."
              />
            </div>
          </div>
        </section>

        <section id="helmet" className={styles.section}>
          <div className={styles.container}>
            <p className={styles.step}>02 · Matching helmet</p>
            <h2>The driver matches the car.</h2>
            <div className={styles.two}>
              <Shot
                src="/images/dirt-track/matching-helmet.jpg"
                alt="Racing helmet and gloves on a table, finished in the same black, orange, and purple graphics as the race car"
                width={1200}
                height={1490}
                maxWidth={460}
                caption="Helmet and gloves in the same black, orange, and purple graphics as the car."
              />
              <div>
                <p className={styles.body}>
                  The helmet carries the car&rsquo;s lightning bolts and
                  color blocking, so the two are recognizably one design in
                  photos and in the pits. Matching gloves finish the set.
                </p>
                <p className={styles.body}>
                  Race teams, local shops, and sponsors can all use the same
                  system: one livery that scales from a single car to a full
                  team.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className={`${styles.section} ${styles.dark}`}>
          <div className={styles.container}>
            <h2>Let&rsquo;s build something that lasts.</h2>
            <div className={styles.contact}>
              <a href="mailto:hello@ironwoodcreativestudio.shop">hello@ironwoodcreativestudio.shop</a>
              <a href="tel:+16812820426">(681) 282-0426</a>
              <span>Clendenin, West Virginia</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
