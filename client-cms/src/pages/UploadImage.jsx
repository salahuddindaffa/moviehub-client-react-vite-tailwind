import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import api from "../api";
import Layout from "../components/Layout";
import Button from "../components/Button";
export default function UploadImage() {
  const { id } = useParams(),
    nav = useNavigate(),
    [movie, setMovie] = useState(null),
    [file, setFile] = useState(null),
    [error, setError] = useState("");
  useEffect(() => {
    api.get(`/movies/${id}`).then(({ data }) => setMovie(data.data));
  }, [id]);
  const submit = async (e) => {
    e.preventDefault();
    try {
      const body = new FormData();
      body.append("file", file);
      await api.patch(`/movies/${id}/image`, body);
      nav("/");
    } catch (e) {
      setError(e.response?.data?.messages || "Upload failed");
    }
  };
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Upload Movie Image</h1>
      {error && <div className="alert alert-error mb-4">{String(error)}</div>}
      {movie && (
        <form
          onSubmit={submit}
          className="card bg-white shadow p-6 max-w-xl space-y-4"
        >
          <h2 className="text-2xl font-bold">{movie.title}</h2>
          <img className="h-80 object-contain" src={movie.imgUrl} />
          <input
            required
            type="file"
            accept="image/*"
            className="file-input file-input-bordered w-full"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <Button type="submit">Upload Image</Button>
        </form>
      )}
    </Layout>
  );
}
