import { useState } from "react";
const empty = { title: "", category: "", price: "", description: "" };

export default function CourseForm({ initial = empty, label, onSave }) {
  const [form, setForm] = useState(initial);

  const submit = async (e) => {
    e.preventDefault();
    if (await onSave(form)) setForm(initial === empty ? empty : form);
  };

  return (
    <form className="card card-body mb-4" onSubmit={submit}>
      {Object.keys(empty).map((field) => (
        <input key={field} className="form-control mb-2" required placeholder={field} aria-label={field}
          type={field === "price" ? "number" : "text"} min="0" value={form[field]}
          onChange={(e) => setForm({ ...form, [field]: e.target.value })} />
      ))}
      <button className="btn btn-dark">{label}</button>
    </form>
  );
}
