import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../contextTemp/ThemeContext";
function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <Link to="/" className="logo">
        Student Manager
      </Link>

      <nav>
        <NavLink to="/">Dashboard</NavLink>

        <NavLink to="/students">Students</NavLink>

        <NavLink to="/add-student">Add Student</NavLink>
      </nav>

      <button onClick={toggleTheme}>
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </header>
  );
}

export default Header;
