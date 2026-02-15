import { Link, useLocation } from "react-router-dom";

export default function Navigation() {
  const location = useLocation();
  const currentPath = location.pathname;

  const linkStyle = (path: string) => {
    const isActive =
      path === "/admin" ? path === currentPath : currentPath.startsWith(path);
    return {
      textDecoration: "none",
      color: isActive ? "#fff" : "#6c7ae0",
      backgroundColor: isActive ? "#6c7ae0" : "transparent",
      padding: "0.5rem 1rem",
      borderRadius: "4px",
      fontWeight: isActive ? "bold" : "normal",
      transition: "all 0.3s ease",
    };
  };

  return (
    <nav
      style={{
        padding: "1rem",
        backgroundColor: "#f0f0f0",
        marginBottom: "2rem",
        borderBottom: "1px solid #ddd",
      }}
    >
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          gap: "1rem",
          margin: 0,
          padding: 0,
        }}
      >
        <li>
          <Link to="/admin" style={linkStyle("/admin")}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/admin/building/list" style={linkStyle("/admin/building")}>
            Buildings
          </Link>
        </li>
        <li>
          <Link to="/admin/categories" style={linkStyle("/admin/categories")}>
            Categories
          </Link>
        </li>
        <li>
          <Link to="/admin/statuses" style={linkStyle("/admin/statuses")}>
            Statuses
          </Link>
        </li>
        <li>
          <Link to="/admin/contacts" style={linkStyle("/admin/contacts")}>
            Contact Info
          </Link>
        </li>

        <li>
          <Link to="/admin/offices" style={linkStyle("/admin/offices")}>
            Offices
          </Link>
        </li>
        <li>
          <Link to="/admin/furnitures" style={linkStyle("/admin/furnitures")}>
            Furnitures
          </Link>
        </li>
        <li>
          <Link to="/admin/partners" style={linkStyle("/admin/partners")}>
            Partners
          </Link>
        </li>
        <li>
          <Link to="/admin/services" style={linkStyle("/admin/services")}>
            Services
          </Link>
        </li>
      </ul>
    </nav>
  );
}
