import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";

export default function HomePage() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchUsers();
  }, [page]);

  const fetchUsers = async () => {
    const res = await api.get(`/users?limit=5&skip=${(page - 1) * 5}`);
    setUsers(res.data.users);
  };

  return (
    <div>
      <h2>Daftar Pengguna</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>
              {user.firstName} {user.lastName}
            </Link>
          </li>
        ))}
      </ul>
      <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Sebelumnya</button>
      <button onClick={() => setPage(page + 1)}>Berikutnya</button>
    </div>
  );
}
