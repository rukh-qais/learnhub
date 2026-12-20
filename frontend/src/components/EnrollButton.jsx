import { useState } from "react";
import { Link } from "react-router-dom";
import api, { errorText } from "../services/api.js";

export default function EnrollButton({ courseId, user }) {
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);

  const enroll = async () => {
    try {
      await api.post("/enroll", { courseId });
      setOk(true);
      setMsg("Enrolled successfully!");
    } catch (err) {
      setOk(false);
      setMsg(errorText(err));
    }
  };

  if (!user) return <Link to="/login" className="btn btn-outline-dark">Login to enroll</Link>;
  if (user.role !== "student") return null;

  return (
    <div className="mb-3">
      <button className="btn btn-warning" onClick={enroll}>Enroll</button>
      {msg && <div className={`alert ${ok ? "alert-success" : "alert-danger"} mt-2`}>{msg}</div>}
    </div>
  );
}