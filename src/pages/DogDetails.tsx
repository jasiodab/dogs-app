import { Link, useParams } from "react-router-dom";
import type { Dog } from "../types/Dog";

type DogDetailsProps = {
  dogs: Dog[];
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
};

export function DogDetails({ dogs, favoriteIds, onToggleFavorite }: DogDetailsProps) {
  const { id } = useParams();
  const dogId = Number(id);
  const dog = dogs.find((item) => item.id === dogId);

  if (!dog) {
    return (
      <section className="page">
        <h1>Nie znaleziono rasy</h1>
        <p className="text">Rasa o podanym identyfikatorze nie istnieje.</p>
        <Link to="/dogs" className="button-link">
          Wróć do listy
        </Link>
      </section>
    );
  }

  const isFavorite = favoriteIds.includes(dog.id);

  return (
    <section className="page">
      <Link to="/dogs" className="back-link">
        ← Wróć do listy
      </Link>
      <h1>{dog.name}</h1>
      <div className="details">
        <p><strong>Waga:</strong> {dog.weight} kg</p>
        <p><strong>Cena:</strong> {dog.price} PLN</p>
        <p><strong>Opis:</strong> {dog.description}</p>
      </div>
      <button type="button" className="button" onClick={() => onToggleFavorite(dog.id)}>
        {isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
      </button>
    </section>
  );
}
