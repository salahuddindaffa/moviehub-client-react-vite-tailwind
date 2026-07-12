import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import api from "../api";
import Layout from "../components/Layout";
import MovieForm from "../components/MovieForm";
export default function MovieEdit() {
  const { id } = useParams(),
    nav = useNavigate(),
    [movie, setMovie] = useState(null),
    [error, setError] = useState("");
  useEffect(() => {
    api
      .get(`/movies/${id}`)
      .then(({ data }) => setMovie(data.data))
      .catch((e) => setError(e.response?.data?.messages || "Not found"));
  }, [id]);
  const submit = async (form) => {
    try {
      await api.put(`/movies/${id}`, form);
      nav("/");
    } catch (e) {
      setError(e.response?.data?.messages || "Update failed");
    }
  };
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Edit Movie</h1>
      {error && <div className="alert alert-error mb-4">{String(error)}</div>}
      {movie && (
        <MovieForm
          initial={movie}
          onSubmit={submit}
          submitLabel="Update Movie"
        />
      )}
    </Layout>
  );
}
