import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./admin.css";

export default function Home() {
  const navigate = useNavigate();
  useEffect(() => {
    if (
      new Date(
        localStorage.getItem("login-info-expires") || "2000-01-01T00:00:00Z",
      ) < new Date()
    ) {
      navigate("/");
    }
  });

  return (
    <div className="centered-limited-div">
      <h2 style={{ paddingBottom: "20px" }}>
        Welcome to Building Management System
      </h2>
      <hr></hr>
      <p style={{ textAlign: "center" }}>
        Choose an option from the navigation menu above.
      </p>

      <div className="admin-home-tiles">
        <Link to="/admin/building/list" className="admin-section tile">
          <div
            style={{
              border: "1px solid #6c7ae0",
              padding: "1rem",
              borderRadius: "8px",
              flex: 1,
              textAlign: "center",
            }}
          >
            <h3>BUILDINGS</h3>
            <p>Manage buildings list here.</p>
          </div>
        </Link>
        <Link to="/admin/categories" className="admin-section tile">
          <div
            style={{
              border: "1px solid #6c7ae0",
              padding: "1rem",
              borderRadius: "8px",
              flex: 1,
              textAlign: "center",
            }}
          >
            <h3>CATEGORIES</h3>
            <p>Manage building categories here.</p>
          </div>
        </Link>
        <Link to="/admin/statuses" className="admin-section tile">
          <div
            style={{
              border: "1px solid #6c7ae0",
              padding: "1rem",
              borderRadius: "8px",
              flex: 1,
              textAlign: "center",
            }}
          >
            <h3>STATUSES</h3>
            <p>Manage building statuses here.</p>
          </div>
        </Link>

        <Link to="/admin/contacts" className="admin-section tile">
          <div
            style={{
              border: "1px solid #6c7ae0",
              padding: "1rem",
              borderRadius: "8px",
              flex: 1,
              textAlign: "center",
            }}
          >
            <h3>CONTACT INFO</h3>
            <p>Manage contact info and social media here.</p>
          </div>
        </Link>
      </div>
      <div className="admin-home-tiles">
        <Link to="/admin/offices" className="admin-section tile">
          <div
            style={{
              border: "1px solid #6c7ae0",
              padding: "1rem",
              borderRadius: "8px",
              flex: 1,
              textAlign: "center",
            }}
          >
            <h3>OFFICES</h3>
            <p>Manage office locations and related details here.</p>
          </div>
        </Link>

        <Link to="/admin/furnitures" className="admin-section tile">
          <div
            style={{
              border: "1px solid #6c7ae0",
              padding: "1rem",
              borderRadius: "8px",
              flex: 1,
              textAlign: "center",
            }}
          >
            <h3>FURNITURES</h3>
            <p>Manage furniture items displayed on the site here.</p>
          </div>
        </Link>

        <Link to="/admin/partners" className="admin-section tile">
          <div
            style={{
              border: "1px solid #6c7ae0",
              padding: "1rem",
              borderRadius: "8px",
              flex: 1,
              textAlign: "center",
            }}
          >
            <h3>PARTNERS</h3>
            <p>Manage partners information displayed on the site here.</p>
          </div>
        </Link>
        <Link to="/admin/services" className="admin-section tile">
          <div
            style={{
              border: "1px solid #6c7ae0",
              padding: "1rem",
              borderRadius: "8px",
              flex: 1,
              textAlign: "center",
            }}
          >
            <h3>SERVICES</h3>
            <p>Manage services information displayed on the site here.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
