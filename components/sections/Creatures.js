import Image from 'next/image';
import Link from 'next/link';
import styles from './Creatures.module.css';

const creatures = [
  {
    src: '/images/bad-apple-origin.jpg',
    alt: 'Bad Apple #1 — the original rotting apple core study, before the character',
    name: 'Bad Apple #1 — where it started',
    text: 'Before the gloves, before the attitude: a rotting apple core, studied and rendered. Every character starts as an observation. This is the observation Bad Apple grew out of.',
    link: '/bad-apple-origin.pdf',
    linkLabel: 'See the first sketch (PDF)',
  },
  {
    src: '/images/bad-apple.jpg',
    alt: 'Bad Apple — a grumpy half-eaten apple core character in boxing gloves',
    name: 'Bad Apple',
    text: 'A bruised apple core in boxing gloves, ready for a fight. Started as a doodle on my wife Tessie\u2019s leg early in our relationship — she kept it, and I kept drawing. Today he’s the gnawed-down, permanently snarling dad of my animated series Apple of My Eye — Bad Apple, or Bart to his family.',
    link: '/apple-of-my-eye',
    linkLabel: 'Meet the whole family →',
    internal: true,
  },
  {
    src: '/images/bad-seed.jpg',
    alt: 'Bad Seed — a smug, mold-spotted character with one finger raised, shown in rendered and line-art styles side by side',
    name: 'Bad Seed',
    text: 'My son heard the Bad Apple stories and figured that made him a bad seed. I heard him say it and had the character drawn in under ten minutes — shown here in both rendered and line-art styles. In Apple of My Eye, he’s Bad Apple’s spitfire oldest son, with one finger always raised.',
    link: '/apple-of-my-eye',
    linkLabel: 'See him in the show →',
    internal: true,
  },
  {
    src: '/images/dusty.jpg',
    alt: 'Dusty — a friendly blue anthropomorphic vacuum cleaner character',
    name: 'Dusty',
    text: 'A cheerful vacuum with a big smile. Proof a mascot can make even a household chore look fun — built for product branding and family-friendly businesses.',
  },
  {
    src: '/images/warhead.png',
    alt: 'Warhead — an angry militaristic bomb character riding itself, cigar in mouth',
    name: 'Warhead',
    text: 'A flying bomb riding itself like a vehicle, cigar lit. Rat-rod and lowbrow style for brands that want attitude — skate shops, taprooms, garages.',
  },
  {
    src: '/images/characters/gibblet-intro.jpg',
    alt: 'Gibblet, a clay-style turkey in a blue star singlet, glitter cape and gold championship belt, arms raised in a wrestling ring while a ring announcer and crowd cheer',
    name: 'Gibblet',
    text: 'A wrestling turkey in a star singlet, a glitter cape, and a championship belt, soaking up a crowd that is chanting his name. Clay-style character art: chunky, tactile, and a little ridiculous.',
  },
  {
    src: '/images/characters/rattitat-ropes.jpg',
    alt: 'Rattitat, a raccoon wrestler in a star-spangled blue cape and red trunks, balancing on the ring ropes with one taped fist raised',
    name: 'Rattitat',
    text: 'A wrestling raccoon in a star-spangled cape, taped fists, and a championship belt of his own, working the top rope.',
  },
  {
    src: '/images/characters/gibblet-corner.jpg',
    alt: 'Gibblet slumped on a folding chair in his corner of the ring, hands taped, with a water bottle and bucket on the canvas',
    name: 'Gibblet, between rounds',
    text: 'Same turkey, different mood: tired, taped up, and sitting on a folding chair in his corner instead of celebrating.',
  },
  {
    src: '/images/characters/rattitat-corner.jpg',
    alt: 'Rattitat slumped on a folding chair in his corner of the ring, hands taped, blue knee pads scuffed',
    name: 'Rattitat, between rounds',
    text: 'The raccoon in the same corner on the same folding chair, banged up and catching his breath. Matching scenes tie the two wrestlers together.',
  },
  {
    src: '/images/bad-apple-tee.png',
    alt: 'Bad Apple graphic t-shirt mockup',
    name: 'Bad Apple, on merch',
    text: 'The character line lives on shirts, stickers, and prints. Ironwood designs the face — then puts it on everything.',
  },
  {
    src: '/images/characters/josh-rattitat-gibblet.jpg',
    alt: 'Josh, dressed as a referee, writes at a desk with a laptop while Rattitat the raccoon and Gibblet the turkey hang out in a run-down apartment gym with a CLAW-SLAM wrestling poster on the wall',
    name: 'The ref and the roster',
    text: 'Josh, as the ref, doing paperwork at his desk while Rattitat and Gibblet take over the apartment. The whole cast in one frame.',
    wide: true,
  },
];

export default function Creatures() {
  return (
    <section id="creatures" className={styles.creatures}>
      <div className={styles.container}>
        <p className={styles.kicker}>Character work</p>
        <h2>The Creatures</h2>
        <p className={styles.lede}>
          Original characters and mascots — where Ironwood got its start.
          Every business deserves a face. These are ours.
        </p>
        <Link href="/apple-of-my-eye" className={styles.featured}>
          <div className={styles.featuredImage}>
            <Image
              src="/apple-of-my-eye/cast-banner.jpg"
              alt="Apple of My Eye — the cast: Granny Smith, Honeycrisp, Bad Apple, Bad Seed, Pip, and Pickle the worm"
              width={1280}
              height={720}
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </div>
          <div className={styles.featuredText}>
            <p className={styles.featuredTag}>New &middot; Original series</p>
            <h3>Apple of My Eye</h3>
            <p>
              A dysfunctional family of fruit, a worm on a leash, and a grandma
              with an eyeball for a head. Watch the trailer and meet the cast.
            </p>
            <span className={styles.featuredCta}>Watch the trailer &rarr;</span>
          </div>
        </Link>
        <div className={styles.grid}>
          {creatures.map((c) => (
            <article key={c.name} className={`${styles.card} ${c.wide ? styles.wide : ''}`}>
              <div className={styles.frame}>
                <Image
                  src={c.src}
                  alt={c.alt}
                  width={c.wide ? 1000 : 600}
                  height={c.wide ? 563 : 600}
                  style={c.wide ? { objectFit: 'contain', width: '100%', height: 'auto' } : { objectFit: 'contain' }}
                />
              </div>
              <h3>{c.name}</h3>
              <p>{c.text}</p>
              {c.link && c.internal && (
                <Link href={c.link} className={styles.originLink}>
                  {c.linkLabel}
                </Link>
              )}
              {c.link && !c.internal && (
                <a href={c.link} target="_blank" rel="noopener noreferrer" className={styles.originLink}>
                  {c.linkLabel}
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
