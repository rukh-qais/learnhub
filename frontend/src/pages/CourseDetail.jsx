import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api, { errorText } from "../services/api.js";
import CourseForm from "../components/CourseForm.jsx";
import EnrollButton from "../components/EnrollButton.jsx";

export default function CourseDetail({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [message, setMessage] = useState("");

  const load = () =>
    api.get(`/courses/${id}`).then((res) => setCourse(res.data)).catch((err) => setMessage(errorText(err)));

  useEffect(() => { load(); }, [id]);

  const update = async (form) => {
    try {
      await api.put(`/courses/${id}`, form);
      await load();
      setMessage("Course updated");
      return true;
    } catch (err) {
      setMessage(errorText(err));
      return false;
    }
  };

  const remove = async () => {
    try {
      await api.delete(`/courses/${id}`);
      navigate("/courses");
    } catch (err) {
      setMessage(errorText(err));
    }
  };

  if (!course) return <p>{message || "Loading..."}</p>;
  const owner = user && (user.role === "admin" || user.id === course.instructor?._id);
  const { title, category, price, description } = course;

  return (
    <>
      {message && <div className="alert alert-info">{message}</div>}
      <h2>{title}</h2>
      <p className="text-muted">{category} | By {course.instructor?.name} | Rs. {price}</p>
      <p>{description}</p>

      <EnrollButton courseId={id} user={user} />

      {owner && (
        <>
          <h5 className="mt-4">Edit course</h5>
          <CourseForm initial={{ title, category, price, description }} label="Save changes" onSave={update} />
          <button className="btn btn-danger" onClick={remove}>Delete course</button>
        </>
      )}
    </>
  );
}