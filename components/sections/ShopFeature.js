import Image from 'next/image';
import Link from 'next/link';
import { featured } from '../../app/shop/products';
import styles from './ShopFeature.module.css';

export default function ShopFeature() {
  return (
    <section id="shop" className={styles.shop}>
      <div className={styles.container}>
        <p className={styles.kicker}>The shop is open</p>
        <h2>Tees, hoodies and wall posters</h2>
        <p className={styles.lede}>
          Characters from Apple of My Eye, the Ironwood pines, travel posters
          and Norse posters. Printed to order and shipped to you.
        </p>
        <div className={styles.grid}>
          {featured.map((p) => (
            <a
              key={p.id}
              className={styles.card}
              href={p.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={p.image}
                alt={p.alt}
                width={500}
                height={500}
                sizes="(max-width: 600px) 45vw, 250px"
                style={{ objectFit: 'cover', width: '100%', height: 'auto' }}
              />
              <span className={styles.name}>{p.name}</span>
              <span className={styles.price}>{p.price}</span>
            </a>
          ))}
        </div>
        <Link href="/shop" className={styles.all}>
          See everything in the shop →
        </Link>
      </div>
    </section>
  );
}
