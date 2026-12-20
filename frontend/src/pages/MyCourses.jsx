import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errorText } from "../services/api.js";

export default function MyCourses() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/my-courses")
      .then((res) => setItems(res.data))
      .catch((err) => setError(errorText(err)));
  }, []);

  return (
    <div>
      <h1>My Courses</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {!error && items.length === 0 && <p>You have not enrolled in any course yet.</p>}
      <div className="row g-3">
        {items.filter((e) => e.course).map((e) => (
          <div className="col-md-4" key={e._id}>
            <div className="card h-100">
              <div className="card-body">
                <span className="badge bg-warning text-dark">{e.course.category}</span>
                <h5 className="mt-2">{e.course.title}</h5>
                <p className="text-muted">By {e.course.instructor?.name}</p>
                <p className="fw-bold">Rs. {e.course.price}</p>
                <Link to={`/courses/${e.course._id}`} className="btn btn-dark">View details</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}