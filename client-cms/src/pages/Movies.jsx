import { useEffect, useState } from "react";
import { Link } from "react-router";
import api from "../api";
import Layout from "../components/Layout";
import Button from "../components/Button";
export default function Movies() {
  const [movies, setMovies] = useState([]),
    [meta, setMeta] = useState({ page: 1, totalPage: 1 }),
    [page, setPage] = useState(1),
    [search, setSearch] = useState(""),
    [sort, setSort] = useState("DESC"),
    [error, setError] = useState("");
  const load = async () => {
    try {
      const { data } = await api.get("/movies", {
        params: { page, limit: 10, search, sort, sortBy: "createdAt" },
      });
      setMovies(data.data);
      setMeta(data.pagination);
    } catch (e) {
      setError(e.response?.data?.messages || "Failed");
    }
  };
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [page, search, sort]);
  const del = async (id) => {
    if (!confirm("Delete this movie?")) return;
    try {
      await api.delete(`/movies/${id}`);
      load();
    } catch (e) {
      setError(e.response?.data?.messages || "Delete failed");
    }
  };
  return (
    <Layout>
      <div className="flex flex-wrap justify-between gap-3 mb-6">
        <h1 className="text-3xl font-bold">Movies</h1>
        <Link className="btn btn-primary" to="/movies/add">
          Add Movie
        </Link>
      </div>
      {error && <div className="alert alert-error mb-4">{String(error)}</div>}
      <div className="flex gap-3 mb-4">
        <input
          className="input input-bordered"
          placeholder="Search..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <select
          className="select select-bordered"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="DESC">Newest</option>
          <option value="ASC">Oldest</option>
        </select>
      </div>
      <div className="overflow-x-auto bg-white rounded-box shadow">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Poster</th>
              <th>Title</th>
              <th>Genre</th>
              <th>Rating</th>
              <th>Author</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((m, i) => (
              <tr key={m.id}>
                <td>{(meta.page - 1) * meta.limit + i + 1}</td>
                <td>
                  <img
                    className="w-14 h-20 object-cover rounded"
                    src={m.imgUrl}
                  />
                </td>
                <td>{m.title}</td>
                <td>{m.Genre?.name}</td>
                <td>⭐ {m.rating}</td>
                <td>{m.User?.username}</td>
                <td className="flex flex-wrap gap-2">
                  <Link className="btn btn-sm" to={`/movies/${m.id}/edit`}>
                    Edit
                  </Link>
                  <Link
                    className="btn btn-sm btn-info"
                    to={`/movies/${m.id}/upload`}
                  >
                    Upload
                  </Link>
                  <Button
                    className="btn btn-sm btn-error"
                    onClick={() => del(m.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="join flex justify-center mt-6">
        <Button
          className="join-item btn"
          disabled={!meta.hasPreviousPage}
          onClick={() => setPage((p) => p - 1)}
        >
          «
        </Button>
        <button className="join-item btn">
          Page {meta.page}/{meta.totalPage || 1}
        </button>
        <Button
          className="join-item btn"
          disabled={!meta.hasNextPage}
          onClick={() => setPage((p) => p + 1)}
        >
          »
        </Button>
      </div>
    </Layout>
  );
}
