import { NavLink, Outlet } from "react-router-dom";

type DogsLayoutProps = {
  favoriteCount: number;
};

export function DogsLayout({ favoriteCount }: DogsLayoutProps) {
  return (
    <div className="app">
      <header className="header">
        <div className="brand">Dogs App</div>
        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "link active" : "link")}>
            Strona główna
          </NavLink>
          <NavLink to="/dogs" className={({ isActive }) => (isActive ? "link active" : "link")}>
            Lista psów
          </NavLink>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <span>Ulubione rasy: {favoriteCount}</span>
      </footer>
    </div>
  );
}
