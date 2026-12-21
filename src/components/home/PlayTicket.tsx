import Words from "./Words";
import Image from "next/image";
import { getPlayProof, listing } from "./play.mjs";
import styles from "./PlayTicket.module.css";

export default async function PlayTicket() {
  const { downloads, rating, quotes } = await getPlayProof();
  const count = downloads.toLocaleString("id-ID");
  return (
    <section
      data-reveal="ticket"
      id="reviews"
      aria-label="CleverCV di Google Play"
      className={styles.ticket}
    >
      <Image className={styles.check} width={120} height={118} src="/home/verified.png" alt="" />
      <Image className={styles.pencil} width={129} height={126} src="/home/pencil.png" alt="" />
      <div className={styles.body}>
        <h2 data-reveal="title">
          <Words>{count + "+ unduhan"}</Words>
        </h2>
        {rating !== null && (
          <p data-reveal="" className={styles.rating}>
            <span aria-hidden="true">★ </span>
            {rating.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
            {" dari 5 di Google Play"}
          </p>
        )}
        {quotes.length ? (
          <div className={styles.reviews}>
            <p data-reveal="">Ulasan bintang lima pilihan</p>
            {quotes.map((quote) => (
              <blockquote data-reveal="" key={quote} dir="auto">
                “{quote}”
              </blockquote>
            ))}
          </div>
        ) : (
          <p data-reveal="copy">
            <Words>Apa kata mereka yang sudah mencoba CleverCV?</Words>
          </p>
        )}
        <a data-reveal="control" href={listing} target="_blank" rel="noopener noreferrer">
          Baca ulasan di Google Play <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
