const bcrypt = require("bcryptjs");
const { User } = require("../models");
const { sign, requireAuth } = require("../middleware/auth");
const { toClientUser, shortId } = require("../utils/helpers");

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });
    const user = await User.findOne({ where: { email: email.toLowerCase() } });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });
    const token = sign(user);
    res.json({ token, user: toClientUser(user) });
  } catch (e) { next(e); }
};

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: "Missing fields" });
    const exists = await User.findOne({ where: { email: email.toLowerCase() } });
    if (exists) return res.status(409).json({ error: "Email already registered" });
    const password_hash = await bcrypt.hash(password, Number(process.env.BCRYPT_ROUNDS || 10));
    const user = await User.create({
      id: shortId("p"),
      email: email.toLowerCase(),
      password_hash,
      role: "patient",
      name,
      phone,
      title: "Patient",
    });
    const token = sign(user);
    res.status(201).json({ token, user: toClientUser(user) });
  } catch (e) { next(e); }
};

exports.me = async (req, res) => {
  res.json({ user: toClientUser(req.user) });
};

exports.requireAuth = requireAuth;
