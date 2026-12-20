import { Router } from "express";
import protect, { authorize } from "../middleware/auth.js";
import { register, login } from "../controllers/authController.js";
import * as c from "../controllers/courseController.js";
import { enroll, myCourses } from "../controllers/enrollmentController.js";

const router = Router();
const wrap = (fn) => (req, res, next) => fn(req, res).catch(next);

router.post("/register", wrap(register));
router.post("/login", wrap(login));

router.get("/courses", wrap(c.getCourses));
router.get("/courses/:id", wrap(c.getCourse));
router.post("/courses", protect, authorize("instructor", "admin"), wrap(c.createCourse));
router.put("/courses/:id", protect, authorize("instructor", "admin"), wrap(c.updateCourse));
router.delete("/courses/:id", protect, authorize("instructor", "admin"), wrap(c.deleteCourse));

router.post("/enroll", protect, authorize("student"), wrap(enroll));
router.get("/my-courses", protect, authorize("student"), wrap(myCourses));

export default router;