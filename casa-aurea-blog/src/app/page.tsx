import Link from "next/link";
import { buscarTodosArtigos } from "@/lib/artigos";
import styles from "./page.module.css";
import Image from "next/image";

export default function Home() {
  const artigos = buscarTodosArtigos();

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span>CASA ÁUREA</span>
          <small>TAROT & AUTOCONHECIMENTO</small>
        </div>

        <nav className={styles.nav}>
          <a href="/">Início</a>
          <a href="#artigos">Artigos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section className={styles.hero}>
        <span className={styles.eyebrow}>
          TAROT • AUTOCONHECIMENTO • EXPERIÊNCIAS
        </span>

        <h1>
          Entre caminhos,
          <br />
          <em>descubra possibilidades.</em>
        </h1>

        <p>
          Reflexões sobre o amor, a vida, os recomeços
          e os caminhos que escolhemos percorrer.
        </p>

        <a href="#artigos" className={styles.button}>
          Explore os artigos
        </a>
      </section>

      <section id="artigos" className={styles.articles}>
        <span>UM ESPAÇO PARA REFLETIR</span>
        <h2>Palavras para cada momento</h2>
        <p>
          Conteúdos sobre Tarot, relacionamentos,
          autoconhecimento e experiências pelo mundo.
        </p>

        <div className={styles.articleGrid}>
          {artigos.map((artigo) => (
            <article key={artigo.slug} className={styles.articleCard}>
              <Image
                src={artigo.imagem}
                alt={artigo.titulo}
                width={600}
                height={400}
                className={styles.articleImage}
              />
              <span>{artigo.categoria}</span>
              <h3>{artigo.titulo}</h3>
              <p>{artigo.descricao}</p>

              <Link href={`/artigos/${artigo.slug}`}>
                Ler artigo →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="sobre" className={styles.about}>
        <h2>Sobre a Casa Áurea</h2>
        <p>
          Um espaço de acolhimento, reflexão e
          descobertas para mulheres que buscam
          compreender melhor seus próprios caminhos.
        </p>
      </section>

      <footer id="contato" className={styles.footer}>
        <span>CASA ÁUREA TAROT</span>
        <p>Entre caminhos, ciclos e possibilidades.</p>
      </footer>
    </main>
  );
}