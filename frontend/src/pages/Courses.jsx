import { useEffect, useState } from "react";
import api, { errorText } from "../services/api.js";
import CourseCard from "../components/CourseCard.jsx";
import CourseForm from "../components/CourseForm.jsx";

export default function Courses({ user }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () =>
    api.get("/courses")
      .then((res) => setCourses(res.data))
      .catch((err) => setError(errorText(err)))
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const addCourse = async (form) => {
    try {
      await api.post("/courses", form);
      setError("");
      await load();
      return true;
    } catch (err) {
      setError(errorText(err));
      return false;
    }
  };

  return (
    <>
      <h2 className="mb-3">Courses</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {user && user.role !== "student" && <CourseForm label="Add course" onSave={addCourse} />}
      {loading ? <p>Loading...</p> : courses.length === 0 ? <p>No courses yet.</p> : (
        <div className="row g-3">
          {courses.map((course) => <CourseCard key={course._id} course={course} />)}
        </div>
      )}
    </>
  );
}
