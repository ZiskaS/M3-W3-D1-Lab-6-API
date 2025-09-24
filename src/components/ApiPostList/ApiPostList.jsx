import { useEffect, useState } from "react";
import styles from "./ApiPostList.module.css";

export default function ApiSongList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);

  const [page, setPage] = useState(1);
  const perPage = 10;

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setPosts(data);
      } catch (e) {
        setError(e.message || "Error cargando API");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      alert("Título y contenido son obligatorios");
      return;
    }
    if (editId) {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${editId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editId, title, body, userId: 1 }),
        }
      );
      const updated = await res.json();
      setPosts((prev) =>
        prev.map((p) => (p.id === editId ? updated : p))
      );
      setEditId(null);
    } else {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body, userId: 1 }),
      });
      const created = await res.json();
      setPosts((prev) => [...prev, created]);
    }
    setTitle("");
    setBody("");
  }

  async function handleDelete(id) {
    if (!confirm("¿Seguro que quieres borrar este post?")) return;
    await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: "DELETE",
    });
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  function handleEdit(post) {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
  }

  const start = (page - 1) * perPage;
  const visiblePosts = posts.slice(start, start + perPage);
  const totalPages = Math.ceil(posts.length / perPage);

  if (loading) return <p className={styles.status}>Cargando…</p>;
  if (error) return <p className={styles.error}>Error: {error}</p>;

  return (
    <section className={styles.wrapper}>
      <h2>Posts desde API (CRUD)</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          className={styles.input}
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className={styles.textarea}
          placeholder="Contenido"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <button type="submit" className={styles.button}>
          {editId ? "Actualizar" : "Crear"}
        </button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setTitle("");
              setBody("");
            }}
          >
            Cancelar
          </button>
        )}
      </form>

      <ul className={styles.list}>
        {visiblePosts.map((p) => (
          <li key={p.id} className={styles.item}>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <div className={styles.actions}>
              <button onClick={() => handleEdit(p)}>Editar</button>
              <button onClick={() => handleDelete(p.id)}>Borrar</button>
            </div>
          </li>
        ))}
      </ul>

      <div className={styles.pagination}>
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Anterior
        </button>
        <span>
          Página {page} de {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Siguiente
        </button>
      </div>
    </section>
  );
}
