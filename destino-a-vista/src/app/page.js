
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.destaque}>
            DESCUBRA • EXPLORE • VIVA
          </span>

          <h1>
            O mundo é grande.
            <br />
            Sua próxima aventura também!
          </h1>

          <p>
            Descubra lugares incríveis, conheça novas culturas
            e encontre inspiração para sua próxima viagem.
          </p>

          <Link href="/destinos" className={styles.botao}>
            Explorar destinos →
          </Link>
        </div>
      </section>

      <section className={styles.sobre}>
        <span className={styles.subtitulo}>DESTINO À VISTA</span>

        <h2>Novos lugares. Novas histórias.</h2>

        <p>
          Acreditamos que viajar é uma das melhores formas de
          descobrir o mundo e também a nós mesmos.
          Aqui você encontra inspiração para conhecer destinos
          especiais e viver experiências inesquecíveis.
        </p>

        <Link href="/destinos" className={styles.link}>
          Conheça nossos destinos →
        </Link>
      </section>
    </div>
  );
}