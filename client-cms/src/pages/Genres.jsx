import { useEffect, useState } from "react";
import api from "../api";
import Layout from "../components/Layout";
export default function Genres() {
  const [genres, setGenres] = useState([]),
    [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/genres")
      .then(({ data }) => setGenres(data.data))
      .catch((e) => setError(e.response?.data?.messages || "Failed"));
  }, []);
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Genres</h1>
      {error && <div className="alert alert-error">{String(error)}</div>}
      <div className="overflow-x-auto bg-white shadow rounded-box">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
            </tr>
          </thead>
          <tbody>
            {genres.map((g) => (
              <tr key={g.id}>
                <td>{g.id}</td>
                <td>{g.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
