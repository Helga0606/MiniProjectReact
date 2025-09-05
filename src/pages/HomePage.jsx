import React, { useEffect, useState } from "react";
import { listUsers } from "../services/api";
import { Link, useNavigate } from "react-router-dom";

export default function HomePage() {
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await listUsers(page);
        setUsers(res.data.data);
        setTotalPages(res.data.total_pages);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [page]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Users</h1>
        <div className="nav">
          {localStorage.getItem("token") ? (
            <button className="btn" onClick={logout}>Logout</button>
          ) : (
            <>
              <Link to="/login"><button className="btn">Login</button></Link>
              <Link to="/register"><button className="btn">Register</button></Link>
            </>
          )}
        </div>
      </div>

      <div className="card">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <div className="users">
              {users.map((u) => (
                <div className="user-card card" key={u.id}>
                  <img className="avatar" src={u.avatar} alt="avatar" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>
                      {u.first_name} {u.last_name}
                    </div>
                    <div style={{ fontSize: 13 }}>{u.email}</div>
                    <div style={{ marginTop: 8 }}>
                      <Link to={`/users/${u.id}`}><button className="btn">Detail</button></Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 12 }}>
              <button className="btn" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                Prev
              </button>
              <div style={{ alignSelf: "center" }}>Page {page} / {totalPages}</div>
              <button className="btn" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                Next
              </button>
            </div>
          </>
        )}
      </div>

      <div className="footer">Built with ReqRes API • Milestone Project</div>
    </div>
  );
}
