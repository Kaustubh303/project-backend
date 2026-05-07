const { Appointment, User } = require("../models");
const { shortId, genToken } = require("../utils/helpers");

const enrich = (a) => {
  const o = a.toJSON();
  o.patientName = o.patient?.name;
  o.doctorName = o.doctor?.name;
  o.specialty = o.doctor?.specialty;
  delete o.patient;
  delete o.doctor;
  return o;
};

exports.list = async (req, res, next) => {
  try {
    const { patient_id, doctor_id, date, status } = req.query;
    const where = {};
    if (patient_id) where.patient_id = patient_id;
    if (doctor_id) where.doctor_id = doctor_id;
    if (date) where.date = date;
    if (status) where.status = status;
    const rows = await Appointment.findAll({
      where,
      include: [
        { model: User, as: "patient", attributes: ["id", "name"] },
        { model: User, as: "doctor", attributes: ["id", "name", "specialty"] },
      ],
      order: [["date", "DESC"], ["time", "DESC"]],
    });
    res.json(rows.map(enrich));
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { patient_id, doctor_id, date, time, reason } = req.body;
    if (!patient_id || !doctor_id || !date || !time) {
      return res.status(400).json({ error: "patient_id, doctor_id, date, time required" });
    }
    const doctor = await User.findOne({ where: { id: doctor_id, role: "doctor" } });
    const patient = await User.findOne({ where: { id: patient_id, role: "patient" } });
    if (!doctor || !patient) return res.status(404).json({ error: "Doctor or patient not found" });

    const appt = await Appointment.create({
      id: shortId("a"),
      patient_id,
      doctor_id,
      date,
      time,
      reason,
      token: genToken(),
      fee: doctor.fee,
      status: "confirmed",
    });
    const full = await Appointment.findByPk(appt.id, {
      include: [
        { model: User, as: "patient", attributes: ["id", "name"] },
        { model: User, as: "doctor", attributes: ["id", "name", "specialty"] },
      ],
    });
    res.status(201).json(enrich(full));
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const appt = await Appointment.findByPk(id);
    if (!appt) return res.status(404).json({ error: "Appointment not found" });
    const fields = ["date", "time", "status", "reason"];
    fields.forEach((f) => { if (req.body[f] !== undefined) appt[f] = req.body[f]; });
    await appt.save();
    const full = await Appointment.findByPk(appt.id, {
      include: [
        { model: User, as: "patient", attributes: ["id", "name"] },
        { model: User, as: "doctor", attributes: ["id", "name", "specialty"] },
      ],
    });
    res.json(enrich(full));
  } catch (e) { next(e); }
};

exports.cancel = async (req, res, next) => {
  try {
    const { id } = req.params;
    const appt = await Appointment.findByPk(id);
    if (!appt) return res.status(404).json({ error: "Appointment not found" });
    appt.status = "cancelled";
    await appt.save();
    res.json({ ok: true, id });
  } catch (e) { next(e); }
};
