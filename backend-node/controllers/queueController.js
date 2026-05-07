const { QueueToken, User } = require("../models");
const { todayISO } = require("../utils/helpers");

exports.list = async (req, res, next) => {
  try {
    const date = req.query.date || todayISO();
    const rows = await QueueToken.findAll({
      where: { date },
      order: [["id", "ASC"]],
    });
    res.json(rows.map((r) => r.toJSON()));
  } catch (e) { next(e); }
};

exports.add = async (req, res, next) => {
  try {
    const { token, patient_id, doctor_id, patient_name, doctor_name, date } = req.body;
    if (!token || !patient_id || !doctor_id) {
      return res.status(400).json({ error: "token, patient_id, doctor_id required" });
    }
    const row = await QueueToken.create({
      token,
      patient_id,
      doctor_id,
      patient_name,
      doctor_name,
      date: date || todayISO(),
      status: "waiting",
    });
    res.status(201).json(row.toJSON());
  } catch (e) { next(e); }
};

exports.advance = async (req, res, next) => {
  try {
    const date = req.body.date || todayISO();
    const all = await QueueToken.findAll({ where: { date }, order: [["id", "ASC"]] });
    const idx = all.findIndex((q) => q.status === "active");
    if (idx >= 0) {
      all[idx].status = "done";
      await all[idx].save();
      if (all[idx + 1]) {
        all[idx + 1].status = "active";
        await all[idx + 1].save();
      }
    } else {
      const next = all.find((q) => q.status === "waiting");
      if (next) { next.status = "active"; await next.save(); }
    }
    const fresh = await QueueToken.findAll({ where: { date }, order: [["id", "ASC"]] });
    res.json(fresh.map((r) => r.toJSON()));
  } catch (e) { next(e); }
};
