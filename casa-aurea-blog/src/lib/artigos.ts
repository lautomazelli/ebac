import artigosData from "@/data/artigos.json";
import slugify from "slugify";

export interface Artigo {
  slug: string;
  imagem: string;
  titulo: string;
  categoria: string;
  descricao: string;
  autor: string;
  data: string;
  conteudo: string[];
}

const artigos: Artigo[] = artigosData.map((artigo) => ({
  ...artigo,
  slug: slugify(artigo.titulo, {
    lower: true,
    strict: true,
    locale: "pt",
  }),
}));

export function buscarTodosArtigos(): Artigo[] {
  return artigos;
}

export function buscarArtigoPorSlug(slug: string): Artigo | undefined {
  return artigos.find((artigo) => artigo.slug === slug);
}