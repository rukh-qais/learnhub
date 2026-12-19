import { Router } from "express";
import protect from "../middleware/auth.js";
import { register, login } from "../controllers/authController.js";
import * as c from "../controllers/courseController.js";

const router = Router();
const wrap = (fn) => (req, res, next) => fn(req, res).catch(next);

router.post("/register", wrap(register));
router.post("/login", wrap(login));
router.get("/courses", wrap(c.getCourses));
router.get("/courses/:id", wrap(c.getCourse));
router.post("/courses", protect, wrap(c.createCourse));
router.put("/courses/:id", protect, wrap(c.updateCourse));
router.delete("/courses/:id", protect, wrap(c.deleteCourse));
export default router;
