import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

export default function RegisterPage() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", username: "", password: ""
  });

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users/add", form);
      alert("Pendaftaran berhasil! Silakan login.");
      navigate("/login");
    } catch (err) {
      alert("Gagal daftar: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <h2>Register</h2>
      <input name="firstName" placeholder="Nama Depan" onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
      <input name="lastName" placeholder="Nama Belakang" onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
      <input name="email" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input name="username" placeholder="Username" onChange={(e) => setForm({ ...form, username: e.target.value })} />
      <input name="password" type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button type="submit">Register</button>
    </form>
  );
}
