
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="p-5 bg-light rounded-4 text-center mb-5">
        <h1 className="display-4 fw-bold">
          Welcome to LearnHub
        </h1>

        <p className="lead mt-3">
          Learn new skills, explore amazing courses
          and build your future with us.
        </p>

        <Link
          className="btn btn-dark btn-lg mt-3"
          to="/courses"
        >
          Explore Courses
        </Link>
      </section>

      {/* Features Section */}
      <section className="text-center mb-5">
        <h2 className="fw-bold mb-4">Why Choose LearnHub?</h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card p-4 h-100 shadow-sm">
              <h3>📚</h3>
              <h5>Quality Courses</h5>
              <p>Learn from organized and useful courses.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-4 h-100 shadow-sm">
              <h3>🎓</h3>
              <h5>Expert Instructors</h5>
              <p>Learn new skills with instructor guidance.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-4 h-100 shadow-sm">
              <h3>🚀</h3>
              <h5>Learn Anywhere</h5>
              <p>Explore courses and grow your knowledge.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-dark text-white p-5 rounded-4 text-center">
        <h2>Start Your Learning Journey Today!</h2>
        <p>Discover courses that help you achieve your goals.</p>
        <Link to="/courses" className="btn btn-warning">
          View All Courses
        </Link>
      </section>
    </div>
  );
}
