const bcrypt = require("bcryptjs");
const { User } = require("../models");
const { toClientUser, shortId } = require("../utils/helpers");

const ROLE = "doctor";

exports.list = async (req, res, next) => {
  try {
    const rows = await User.findAll({ where: { role: ROLE }, order: [["createdAt", "DESC"]] });
    res.json(rows.map(toClientUser));
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, email, password = "doctor123", phone, specialty, experience = 1, fee = 120, avatar } = req.body;
    if (!name || !email) return res.status(400).json({ error: "name and email required" });
    const password_hash = await bcrypt.hash(password, Number(process.env.BCRYPT_ROUNDS || 10));
    const doctor = await User.create({
      id: shortId("d"),
      email: email.toLowerCase(),
      password_hash,
      role: ROLE,
      name,
      phone,
      avatar,
      title: specialty,
      specialty,
      experience,
      fee,
      rating: 4.5,
      available: true,
    });
    res.status(201).json(toClientUser(doctor));
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const doctor = await User.findOne({ where: { id, role: ROLE } });
    if (!doctor) return res.status(404).json({ error: "Doctor not found" });
    const fields = ["name", "phone", "specialty", "experience", "fee", "available", "avatar", "rating"];
    fields.forEach((f) => { if (req.body[f] !== undefined) doctor[f] = req.body[f]; });
    await doctor.save();
    res.json(toClientUser(doctor));
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    const n = await User.destroy({ where: { id, role: ROLE } });
    if (!n) return res.status(404).json({ error: "Doctor not found" });
    res.json({ ok: true });
  } catch (e) { next(e); }
};
