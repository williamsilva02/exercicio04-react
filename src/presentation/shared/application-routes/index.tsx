import React, { Suspense } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

// Lazy loading dos componentes
const Home = React.lazy(() => import("../../views/home/home"));
const Movie = React.lazy(() => import("../../views/movie/movie"));
const Favs = React.lazy(() => import("../../views/favs/favs"));

export function ApplicationRoutes() {
  return (
    <BrowserRouter>
      {/* Menu de navegação simples exigido no exercício */}
      <nav style={{ padding: '20px', background: '#f0f2f5', marginBottom: '20px' }}>
        <ul style={{ display: 'flex', gap: '20px', listStyle: 'none', margin: 0, padding: 0 }}>
          <li>
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link to={"/favs"}>Filmes Favoritos</Link>
          </li>
        </ul>
      </nav>

      {/* Suspense é necessário quando usamos React.lazy */}
      <Suspense fallback={<div>Carregando...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:movieId" element={<Movie />} />
          <Route path="/favs" element={<Favs />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}