import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api";
import Button from "../components/Button";
export default function Login() {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [error, setError] = useState("");
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/login", { email, password });
      localStorage.setItem("Access_Token", data.access_token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("userId", data.userId);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.messages || "Login failed");
    }
  };
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral">
      <form
        onSubmit={submit}
        className="card bg-base-100 shadow-2xl p-8 w-full max-w-md space-y-4"
      >
        <h1 className="text-3xl font-bold">MovieHub CMS</h1>
        {error && <div className="alert alert-error">{String(error)}</div>}
        <input
          required
          type="email"
          className="input input-bordered w-full"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          required
          type="password"
          className="input input-bordered w-full"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit">Login</Button>
      </form>
    </main>
  );
}
