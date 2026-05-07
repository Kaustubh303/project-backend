const bcrypt = require("bcryptjs");
const { User } = require("../models");
const { toClientUser, shortId } = require("../utils/helpers");

const ROLE = "receptionist";

exports.list = async (req, res, next) => {
  try {
    const rows = await User.findAll({ where: { role: ROLE }, order: [["createdAt", "DESC"]] });
    res.json(rows.map(toClientUser));
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, email, password = "reception123", phone, shift = "Morning" } = req.body;
    if (!name || !email) return res.status(400).json({ error: "name and email required" });
    const password_hash = await bcrypt.hash(password, Number(process.env.BCRYPT_ROUNDS || 10));
    const r = await User.create({
      id: shortId("r"),
      email: email.toLowerCase(),
      password_hash,
      role: ROLE,
      name,
      phone,
      title: "Front Desk",
      shift,
      active: true,
    });
    res.status(201).json(toClientUser(r));
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const r = await User.findOne({ where: { id, role: ROLE } });
    if (!r) return res.status(404).json({ error: "Receptionist not found" });
    const fields = ["name", "phone", "shift", "active", "avatar"];
    fields.forEach((f) => { if (req.body[f] !== undefined) r[f] = req.body[f]; });
    await r.save();
    res.json(toClientUser(r));
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    const n = await User.destroy({ where: { id, role: ROLE } });
    if (!n) return res.status(404).json({ error: "Receptionist not found" });
    res.json({ ok: true });
  } catch (e) { next(e); }
};
