import { Routes, Route } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Movies from "./pages/Movies";
import MovieCreate from "./pages/MovieCreate";
import MovieEdit from "./pages/MovieEdit";
import UploadImage from "./pages/UploadImage";
import Genres from "./pages/Genres";
import AddStaff from "./pages/AddStaff";
const P = ({ children }) => <ProtectedRoute>{children}</ProtectedRoute>;
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <P>
            <Movies />
          </P>
        }
      />
      <Route
        path="/movies/add"
        element={
          <P>
            <MovieCreate />
          </P>
        }
      />
      <Route
        path="/movies/:id/edit"
        element={
          <P>
            <MovieEdit />
          </P>
        }
      />
      <Route
        path="/movies/:id/upload"
        element={
          <P>
            <UploadImage />
          </P>
        }
      />
      <Route
        path="/genres"
        element={
          <P>
            <Genres />
          </P>
        }
      />
      <Route
        path="/staff/add"
        element={
          <P>
            <AddStaff />
          </P>
        }
      />
    </Routes>
  );
}
