import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { errorText } from "../services/api.js";

export default function AuthPage({ isRegister, onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [error, setError] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(isRegister ? "/register" : "/login", form);
      onAuth(res.data);
      navigate("/courses");
    } catch (err) {
      setError(errorText(err));
    }
  };

  return (
    <form className="mx-auto" style={{ maxWidth: 420 }} onSubmit={submit}>
      <h2 className="mb-3">{isRegister ? "Create account" : "Login"}</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {isRegister && <input className="form-control mb-2" name="name" placeholder="Name" required onChange={change} />}
      <input className="form-control mb-2" name="email" type="email" placeholder="Email" required onChange={change} />
      <input className="form-control mb-2" name="password" type="password" placeholder="Password" minLength={6} required onChange={change} />
      {isRegister && (
        <select className="form-select mb-2" name="role" onChange={change}>
          <option value="student">Student</option>
          <option value="instructor">Instructor</option>
        </select>
      )}
      <button className="btn btn-dark w-100">{isRegister ? "Register" : "Login"}</button>
    </form>
  );
}
