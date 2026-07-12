import { useState } from "react";
import { useNavigate, Navigate } from "react-router";
import api from "../api";
import Layout from "../components/Layout";
import Button from "../components/Button";
export default function AddStaff() {
  const nav = useNavigate(),
    [error, setError] = useState("");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    phoneNumber: "",
    address: "",
  });
  if (localStorage.getItem("role") !== "admin")
    return <Navigate to="/" replace />;
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/register", form);
      nav("/");
    } catch (e) {
      setError(e.response?.data?.messages || "Register failed");
    }
  };
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Add Staff</h1>
      {error && <div className="alert alert-error mb-4">{String(error)}</div>}
      <form onSubmit={submit} className="card bg-white shadow p-6 space-y-4">
        {Object.keys(form).map((k) => (
          <input
            key={k}
            required
            type={
              k === "password" ? "password" : k === "email" ? "email" : "text"
            }
            name={k}
            className="input input-bordered w-full"
            placeholder={k}
            value={form[k]}
            onChange={change}
          />
        ))}
        <Button type="submit">Register Staff</Button>
      </form>
    </Layout>
  );
}
