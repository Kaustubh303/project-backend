const { Prescription, Medicine, User, sequelize } = require("../models");
const { shortId, todayISO } = require("../utils/helpers");

const enrich = (p) => {
  const o = p.toJSON();
  o.patientName = o.patient?.name;
  o.doctorName = o.doctor?.name;
  delete o.patient;
  delete o.doctor;
  return o;
};

exports.list = async (req, res, next) => {
  try {
    const { patient_id, doctor_id } = req.query;
    const where = {};
    if (patient_id) where.patient_id = patient_id;
    if (doctor_id) where.doctor_id = doctor_id;
    const rows = await Prescription.findAll({
      where,
      include: [
        { model: User, as: "patient", attributes: ["id", "name"] },
        { model: User, as: "doctor", attributes: ["id", "name"] },
        { model: Medicine, as: "medicines" },
      ],
      order: [["date", "DESC"]],
    });
    res.json(rows.map(enrich));
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { patient_id, doctor_id, diagnosis, notes, medicines = [], date } = req.body;
    if (!patient_id || !doctor_id || !diagnosis) {
      return res.status(400).json({ error: "patient_id, doctor_id, diagnosis required" });
    }
    const id = shortId("pr");
    const rx = await Prescription.create(
      { id, patient_id, doctor_id, diagnosis, notes, date: date || todayISO(), status: "ready" },
      { transaction: t }
    );
    if (Array.isArray(medicines) && medicines.length) {
      await Medicine.bulkCreate(
        medicines.filter((m) => m.name).map((m) => ({
          prescription_id: id,
          name: m.name,
          dosage: m.dosage,
          frequency: m.frequency,
          duration: m.duration,
        })),
        { transaction: t }
      );
    }
    await t.commit();
    const full = await Prescription.findByPk(id, {
      include: [
        { model: User, as: "patient", attributes: ["id", "name"] },
        { model: User, as: "doctor", attributes: ["id", "name"] },
        { model: Medicine, as: "medicines" },
      ],
    });
    res.status(201).json(enrich(full));
  } catch (e) { await t.rollback(); next(e); }
};

exports.get = async (req, res, next) => {
  try {
    const rx = await Prescription.findByPk(req.params.id, {
      include: [
        { model: User, as: "patient", attributes: ["id", "name"] },
        { model: User, as: "doctor", attributes: ["id", "name"] },
        { model: Medicine, as: "medicines" },
      ],
    });
    if (!rx) return res.status(404).json({ error: "Not found" });
    res.json(enrich(rx));
  } catch (e) { next(e); }
};
