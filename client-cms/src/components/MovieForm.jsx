import { useEffect, useState } from "react";
import api from "../api";
import Button from "./Button";
export default function MovieForm({ initial = {}, onSubmit, submitLabel }) {
  const [genres, setGenres] = useState([]);
  const [form, setForm] = useState({
    title: "",
    synopsis: "",
    trailerUrl: "",
    imgUrl: "",
    rating: "",
    genreId: "",
    ...initial,
  });
  useEffect(() => {
    setForm((f) => ({ ...f, ...initial }));
    api.get("/genres").then(({ data }) => setGenres(data.data));
  }, [initial?.id]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <form
      className="card bg-base-100 shadow-xl p-6 space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
    >
      <input
        required
        className="input input-bordered w-full"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={change}
      />
      <textarea
        required
        className="textarea textarea-bordered w-full"
        name="synopsis"
        placeholder="Synopsis"
        value={form.synopsis}
        onChange={change}
      />
      <input
        required
        className="input input-bordered w-full"
        name="trailerUrl"
        placeholder="Trailer URL"
        value={form.trailerUrl}
        onChange={change}
      />
      <input
        required
        className="input input-bordered w-full"
        name="imgUrl"
        placeholder="Image URL"
        value={form.imgUrl}
        onChange={change}
      />
      <input
        required
        min="1"
        max="10"
        type="number"
        className="input input-bordered w-full"
        name="rating"
        placeholder="Rating"
        value={form.rating}
        onChange={change}
      />
      <select
        required
        className="select select-bordered w-full"
        name="genreId"
        value={form.genreId}
        onChange={change}
      >
        <option value="">Select genre</option>
        {genres.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>
      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
