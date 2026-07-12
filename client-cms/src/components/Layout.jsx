import { NavLink, useNavigate } from "react-router";
export default function Layout({ children }) {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };
  return (
    <div className="min-h-screen">
      <div className="navbar bg-neutral text-neutral-content px-6">
        <div className="flex-1 text-xl font-bold">🎬 MovieHub CMS</div>
        <div className="flex gap-2">
          <NavLink className="btn btn-ghost" to="/">
            Movies
          </NavLink>
          <NavLink className="btn btn-ghost" to="/genres">
            Genres
          </NavLink>
          {localStorage.getItem("role") === "admin" && (
            <NavLink className="btn btn-ghost" to="/staff/add">
              Add Staff
            </NavLink>
          )}
          <button className="btn btn-error btn-sm" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
      <main className="max-w-7xl mx-auto p-6">{children}</main>
    </div>
  );
}
