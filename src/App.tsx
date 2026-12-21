import { Navigate, Route, Routes } from "react-router-dom";
import { useState } from "react";
import { DogsLayout } from "./layouts/DogsLayout";
import { Home } from "./pages/Home";
import { Dogs } from "./pages/Dogs";
import { DogDetails } from "./pages/DogDetails";
import dogsData from "./data/dogs.json";
import type { Dog } from "./types/Dog";

const dogs: Dog[] = dogsData;

function App() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  function toggleFavorite(id: number) {
    setFavoriteIds((current) =>
      current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id],
    );
  }

  return (
    <Routes>
      <Route element={<DogsLayout favoriteCount={favoriteIds.length} />}>
        <Route path="/" element={<Home />} />
        <Route
          path="/dogs"
          element={<Dogs dogs={dogs} favoriteIds={favoriteIds} />}
        />
        <Route
          path="/dogs/:id"
          element={<DogDetails dogs={dogs} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
