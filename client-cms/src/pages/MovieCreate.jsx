import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api";
import Layout from "../components/Layout";
import MovieForm from "../components/MovieForm";
export default function MovieCreate() {
  const nav = useNavigate(),
    [error, setError] = useState("");
  const submit = async (form) => {
    try {
      await api.post("/movies", form);
      nav("/");
    } catch (e) {
      setError(e.response?.data?.messages || "Create failed");
    }
  };
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Create Movie</h1>
      {error && <div className="alert alert-error mb-4">{String(error)}</div>}
      <MovieForm onSubmit={submit} submitLabel="Create Movie" />
    </Layout>
  );
}
