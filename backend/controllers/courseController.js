import Course from "../models/Course.js";

const pick = ({ title, description, category, price }) => ({ title, description, category, price });
const canChange = (course, user) => user.role === "admin" || course.instructor.equals(user.id);

export async function getCourses(req, res) {
  res.json(await Course.find().populate("instructor", "name").sort("-createdAt"));
}

export async function getCourse(req, res) {
  const course = await Course.findById(req.params.id).populate("instructor", "name");
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json(course);
}

export async function createCourse(req, res) {
  if (req.user.role === "student") return res.status(403).json({ message: "Only instructors can add courses" });
  res.status(201).json(await Course.create({ ...pick(req.body), instructor: req.user.id }));
}

export async function updateCourse(req, res) {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });
  if (!canChange(course, req.user)) return res.status(403).json({ message: "Not your course" });
  Object.assign(course, JSON.parse(JSON.stringify(pick(req.body))));
  res.json(await course.save());
}

export async function deleteCourse(req, res) {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });
  if (!canChange(course, req.user)) return res.status(403).json({ message: "Not your course" });
  await course.deleteOne();
  res.json({ message: "Course deleted" });
}
