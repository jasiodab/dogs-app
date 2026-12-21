import { Link } from "react-router-dom";
import type { Dog } from "../types/Dog";

type DogCardProps = {
  dog: Dog;
  isFavorite: boolean;
};

export function DogCard({ dog, isFavorite }: DogCardProps) {
  return (
    <article className="card">
      <div className="card-top">
        <h2 className="card-title">
          <Link to={`/dogs/${dog.id}`} className="card-link">
            {dog.name}
          </Link>
        </h2>
        {isFavorite && <span className="badge">Ulubiony</span>}
      </div>
      <p className="meta">Waga: {dog.weight} kg</p>
      <p className="meta">Cena: {dog.price} PLN</p>
      <Link to={`/dogs/${dog.id}`} className="details-link">
        Szczegóły
      </Link>
    </article>
  );
}
