import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";

export async function enroll(req, res) {
  const { courseId } = req.body;
  if (!courseId) return res.status(400).json({ message: "courseId is required" });

  const course = await Course.findById(courseId);
  if (!course) return res.status(404).json({ message: "Course not found" });

  const already = await Enrollment.findOne({ student: req.user.id, course: courseId });
  if (already) return res.status(400).json({ message: "You are already enrolled in this course" });

  const enrollment = await Enrollment.create({ student: req.user.id, course: courseId });
  res.status(201).json(enrollment);
}

export async function myCourses(req, res) {
  const enrollments = await Enrollment.find({ student: req.user.id })
    .populate({ path: "course", populate: { path: "instructor", select: "name" } });
  res.json(enrollments);
}