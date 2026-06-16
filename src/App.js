import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/">Student List</Link>

        <Link to="/favourites">
          Favourite Students
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<StudentList />} />

        <Route
          path="/favourites"
          element={<FavouriteStudents />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;