import { Link } from "react-router-dom";

export function Home() {
  return (
    <section className="page">
      <h1>Dogs App</h1>
      <p className="text">
        Prosta aplikacja do przeglądania ras psów. Możesz wyszukać rasę, posortować
        listę, przefiltrować psy według wielkości i zobaczyć szczegóły każdej rasy.
      </p>
      <Link to="/dogs" className="button-link">
        Przejdź do listy psów
      </Link>
    </section>
  );
}
