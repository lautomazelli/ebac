
import destinos from "../../data/destinos";
import CardDestino from "../../components/CardDestino/CardDestino";
import styles from "./page.module.css";

export default function Destinos() {
  return (
    <section className={styles.pagina}>
      <div className={styles.introducao}>
        <span className={styles.destaque}>EXPLORE O MUNDO</span>

        <h1>Encontre seu próximo destino!</h1>

        <p>
          Lugares incríveis, experiências inesquecíveis e novas
          histórias esperando por você.
        </p>
      </div>

      <div className={styles.grade}>
        {destinos.map((destino) => (
          <CardDestino key={destino.id} destino={destino} />
        ))}
      </div>
    </section>
  );
}