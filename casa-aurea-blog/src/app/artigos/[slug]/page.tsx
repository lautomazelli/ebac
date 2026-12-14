import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
    buscarArtigoPorSlug,
    buscarTodosArtigos,
} from "@/lib/artigos";
import styles from "./page.module.css";
import Image from "next/image";

interface PaginaArtigoProps {
    params: Promise<{
        slug: string;
    }>;
}

export function generateStaticParams() {
    const artigos = buscarTodosArtigos();

    return artigos.map((artigo) => ({
        slug: artigo.slug,
    }));
}

export async function generateMetadata({
    params,
}: PaginaArtigoProps): Promise<Metadata> {
    const { slug } = await params;
    const artigo = buscarArtigoPorSlug(slug);

    if (!artigo) {
        return {
            title: "Artigo não encontrado | Casa Áurea",
        };
    }

    return {
        title: `${artigo.titulo} | Casa Áurea`,
        description: artigo.descricao,
    };
}

export default async function PaginaArtigo({
    params,
}: PaginaArtigoProps) {
    const { slug } = await params;
    const artigo = buscarArtigoPorSlug(slug);

    if (!artigo) {
        notFound();
    }

    const artigos = buscarTodosArtigos();

    const indiceAtual = artigos.findIndex(
        (item) => item.slug === slug
    );

    const artigoAnterior =
        indiceAtual > 0 ? artigos[indiceAtual - 1] : null;

    const proximoArtigo =
        indiceAtual < artigos.length - 1
            ? artigos[indiceAtual + 1]
            : null;

    return (
        <main className={styles.main}>
            <header className={styles.header}>
                <Link href="/" className={styles.logo}>
                    <span>CASA ÁUREA</span>
                    <small>TAROT & AUTOCONHECIMENTO</small>
                </Link>
            </header>

            <article className={styles.article}>
                <Link href="/" className={styles.backLink}>
                    ← Voltar para os artigos
                </Link>

                <span className={styles.category}>
                    {artigo.categoria}
                </span>

                <h1>{artigo.titulo}</h1>

                <Image
                    src={artigo.imagem}
                    alt={artigo.titulo}
                    width={1200}
                    height={700}
                    className={styles.articleImage}
                />

                <p className={styles.metadata}>
                    Por {artigo.autor} ·{" "}
                    {new Date(artigo.data + "T12:00:00").toLocaleDateString("pt-BR")}
                </p>

                <div className={styles.content}>
                    {artigo.conteudo.map((paragrafo, index) => (
                        <p key={index}>{paragrafo}</p>
                    ))}
                </div>
            </article>

            <footer className={styles.footer}>
                <div className={styles.articleNavigation}>
                    {artigoAnterior && (
                        <Link href={`/artigos/${artigoAnterior.slug}`}>
                            ← Artigo anterior
                        </Link>
                    )}

                    <Link href="/">
                        Voltar à Casa Áurea
                    </Link>

                    {proximoArtigo && (
                        <Link href={`/artigos/${proximoArtigo.slug}`}>
                            Próximo artigo →
                        </Link>
                    )}
                </div>
            </footer>
        </main>
    );
}