import { useSearchParams } from "react-router-dom";
import { DogCard } from "../components/DogCard";
import type { Dog } from "../types/Dog";

type DogsProps = {
  dogs: Dog[];
  favoriteIds: number[];
};

type SortOption = "default" | "name-asc" | "price-asc" | "price-desc";
type SizeOption = "all" | "small" | "medium" | "large";

function getSize(weight: number): SizeOption {
  if (weight <= 5) return "small";
  if (weight <= 10) return "medium";
  return "large";
}

function isSortOption(value: string | null): value is SortOption {
  return value === "default" || value === "name-asc" || value === "price-asc" || value === "price-desc";
}

function isSizeOption(value: string | null): value is SizeOption {
  return value === "all" || value === "small" || value === "medium" || value === "large";
}

export function Dogs({ dogs, favoriteIds }: DogsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";
  const sortParam = searchParams.get("sort");
  const sizeParam = searchParams.get("size");
  const sort: SortOption = isSortOption(sortParam) ? sortParam : "default";
  const size: SizeOption = isSizeOption(sizeParam) ? sizeParam : "all";

  function updateParam(key: string, value: string, defaultValue: string) {
    const next = new URLSearchParams(searchParams);
    if (value === defaultValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  }

  const normalizedQuery = query.trim().toLowerCase();

  const visibleDogs = dogs
    .filter((dog) => dog.name.toLowerCase().includes(normalizedQuery))
    .filter((dog) => (size === "all" ? true : getSize(dog.weight) === size))
    .slice()
    .sort((a, b) => {
      if (sort === "name-asc") return a.name.localeCompare(b.name, "pl");
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      return a.id - b.id;
    });

  return (
    <section className="page">
      <div className="page-head">
        <h1>Lista ras psów</h1>
        <p className="text">Znaleziono: {visibleDogs.length} | Ulubione: {favoriteIds.length}</p>
      </div>

      <div className="controls">
        <label className="field">
          <span>Szukaj po nazwie</span>
          <input
            type="text"
            value={query}
            onChange={(event) => updateParam("query", event.target.value, "")}
            placeholder="np. labrador"
            className="input"
          />
        </label>

        <label className="field">
          <span>Sortowanie</span>
          <select
            value={sort}
            onChange={(event) => updateParam("sort", event.target.value, "default")}
            className="input"
          >
            <option value="default">Domyślnie</option>
            <option value="name-asc">Nazwa (A-Z)</option>
            <option value="price-asc">Cena: rosnąco</option>
            <option value="price-desc">Cena: malejąco</option>
          </select>
        </label>

        <label className="field">
          <span>Wielkość</span>
          <select
            value={size}
            onChange={(event) => updateParam("size", event.target.value, "all")}
            className="input"
          >
            <option value="all">Wszystkie</option>
            <option value="small">Małe (do 5 kg)</option>
            <option value="medium">Średnie (5-10 kg)</option>
            <option value="large">Duże (powyżej 10 kg)</option>
          </select>
        </label>
      </div>

      {visibleDogs.length === 0 ? (
        <p className="empty">Brak ras spełniających wybrane kryteria.</p>
      ) : (
        <div className="grid">
          {visibleDogs.map((dog) => (
            <DogCard key={dog.id} dog={dog} isFavorite={favoriteIds.includes(dog.id)} />
          ))}
        </div>
      )}
    </section>
  );
}
