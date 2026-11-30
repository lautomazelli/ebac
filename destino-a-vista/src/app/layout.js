
import "./globals.css";
import Layout from "../components/Layout/Layout";

export const metadata = {
  title: "Destino à Vista | Explore o mundo",
  description:
    "Descubra destinos incríveis, conheça novos lugares e encontre inspiração para sua próxima viagem.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}