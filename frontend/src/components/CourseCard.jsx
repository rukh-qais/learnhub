import { Link } from "react-router-dom";
export default function CourseCard({ course }) {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <span className="badge text-bg-warning mb-2">{course.category}</span>
          <h5 className="card-title">{course.title}</h5>
          <p className="card-text text-muted">By {course.instructor?.name}</p>
          <p className="fw-bold">Rs. {course.price}</p>
          <Link className="btn btn-dark btn-sm" to={`/courses/${course._id}`}>View details</Link>
        </div>
      </div>
    </div>
  );
}
