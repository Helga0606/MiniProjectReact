import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { singleUser } from "../services/api";

export default function UserDetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await singleUser(id);
        setUser(res.data.data);
      } catch (err) {
        setError(err.response?.status === 404 ? "User not found" : "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div className="container"><div className="card">Loading...</div></div>;
  if (error) return <div className="container"><div className="card">{error} <div><Link to="/">Kembali</Link></div></div></div>;

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 720, margin: "0 auto" }}>
        {user && (
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <img className="avatar" src={user.avatar} alt="avatar" />
            <div>
              <h2>{user.first_name} {user.last_name}</h2>
              <div>{user.email}</div>
              <div style={{ marginTop: 12 }}>
                <Link to="/"><button className="btn">Back to list</button></Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
