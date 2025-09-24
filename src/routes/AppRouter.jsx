import { Routes, Route, Navigate, NavLink, Outlet } from "react-router-dom";
import SongList from "../components/SongList/SongList";
import ContactForm from "../components/ContactForm/ContactForm";
import ApiPostList from "../components/ApiPostList/ApiPostList";

function Layout() {
  return (
    <>
      <header style={{ padding: "12px 16px", borderBottom: "1px solid #eee" }}>
        <nav style={{ display: "flex", gap: 12 }}>
          <NavLink
            to="/home"
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#1d4ed8" : "#111827",
              fontWeight: isActive ? 700 : 500,
            })}
          >
            Home
          </NavLink>
          <NavLink
            to="/canciones"
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#1d4ed8" : "#111827",
              fontWeight: isActive ? 700 : 500,
            })}
          >
            Canciones
          </NavLink>
          <NavLink
            to="/api-posts"
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#1d4ed8" : "#111827",
              fontWeight: isActive ? 700 : 500,
            })}
          >
            API Posts
          </NavLink>
          <NavLink
            to="/contacto"
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#1d4ed8" : "#111827",
              fontWeight: isActive ? 700 : 500,
            })}
          >
            Contacto
          </NavLink>
        </nav>
      </header>
      <main style={{ padding: 16 }}>
        <Outlet />
      </main>
    </>
  );
}

function Home() {
  return (
    <section>
      <h1>Bienvenido a Mi Web</h1>
      <p>Explora mis canciones favoritas en la sección "Canciones".</p>
    </section>
  );
}

function NotFound() {
  return (
    <section>
      <h2>404 · Ruta no encontrada</h2>
      <p>La página que buscas no existe.</p>
    </section>
  );
}

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/canciones" element={<SongList />} />
        <Route path="/api-posts" element={<ApiPostList />} />
        <Route path="/contacto" element={<ContactForm />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
