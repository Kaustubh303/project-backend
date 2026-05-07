const bcrypt = require("bcryptjs");
const { User } = require("../models");
const { toClientUser, shortId, todayISO } = require("../utils/helpers");

const ROLE = "patient";

exports.list = async (req, res, next) => {
  try {
    const rows = await User.findAll({ where: { role: ROLE }, order: [["createdAt", "DESC"]] });
    res.json(rows.map(toClientUser));
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, email, password = "patient123", phone, age, gender = "Female", blood_group = "O+", address, allergies, emergency_contact, dob } = req.body;
    if (!name || !email) return res.status(400).json({ error: "name and email required" });
    const password_hash = await bcrypt.hash(password, Number(process.env.BCRYPT_ROUNDS || 10));
    const patient = await User.create({
      id: shortId("p"),
      email: email.toLowerCase(),
      password_hash,
      role: ROLE,
      name,
      phone,
      title: "Patient",
      age,
      gender,
      blood_group,
      address,
      allergies,
      emergency_contact,
      dob,
      last_visit: todayISO(),
    });
    res.status(201).json(toClientUser(patient));
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const patient = await User.findOne({ where: { id, role: ROLE } });
    if (!patient) return res.status(404).json({ error: "Patient not found" });
    const fields = ["name", "phone", "age", "gender", "blood_group", "address", "allergies", "emergency_contact", "dob", "avatar"];
    fields.forEach((f) => { if (req.body[f] !== undefined) patient[f] = req.body[f]; });
    await patient.save();
    res.json(toClientUser(patient));
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    const n = await User.destroy({ where: { id, role: ROLE } });
    if (!n) return res.status(404).json({ error: "Patient not found" });
    res.json({ ok: true });
  } catch (e) { next(e); }
};
