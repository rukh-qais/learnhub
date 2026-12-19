import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const send = (res, user, status = 200) => {
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.status(status).json({ token, user: { id: user._id, name: user.name, role: user.role } });
};

export async function register(req, res) {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || password.length < 6)
    return res.status(400).json({ message: "Name, email and a password of 6+ characters are required" });
  if (await User.findOne({ email: email.toLowerCase() }))
    return res.status(400).json({ message: "This email is already registered" });
  const user = await User.create({
    name, email, password: await bcrypt.hash(password, 10),
    role: role === "instructor" ? "instructor" : "student"
  });
  send(res, user, 201);
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(401).json({ message: "Wrong email or password" });
  send(res, user);
}
