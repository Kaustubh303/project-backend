const { User, Appointment, sequelize } = require("../models");
const { Op, fn, col, literal } = require("sequelize");
const { todayISO } = require("../utils/helpers");

exports.summary = async (req, res, next) => {
  try {
    const today = todayISO();

    const [activeDoctors, patientsToday, appointmentsToday, totalRevenueRow] = await Promise.all([
      User.count({ where: { role: "doctor", available: true } }),
      Appointment.count({ where: { date: today }, distinct: true, col: "patient_id" }),
      Appointment.count({ where: { date: today } }),
      Appointment.findOne({
        attributes: [[fn("SUM", col("fee")), "total"]],
        where: { status: { [Op.in]: ["completed", "confirmed"] } },
        raw: true,
      }),
    ]);

    // Daily patient counts (last 14 days)
    const fourteenDaysAgo = new Date(); fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 13);
    const dailyRows = await Appointment.findAll({
      attributes: ["date", [fn("COUNT", col("id")), "patients"]],
      where: { date: { [Op.gte]: fourteenDaysAgo.toISOString().slice(0, 10) } },
      group: ["date"],
      order: [["date", "ASC"]],
      raw: true,
    });
    const dailyPatients = dailyRows.map((r) => ({
      date: r.date,
      label: new Date(r.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      patients: Number(r.patients),
      newPatients: Math.max(1, Math.round(Number(r.patients) * 0.35)),
    }));

    // Status pie
    const statusRows = await Appointment.findAll({
      attributes: ["status", [fn("COUNT", col("id")), "count"]],
      group: ["status"],
      raw: true,
    });
    const appointmentStatusPie = statusRows.map((r) => ({
      name: r.status.charAt(0).toUpperCase() + r.status.slice(1),
      value: Number(r.count),
    }));

    // Doctor performance
    const docPerf = await Appointment.findAll({
      attributes: ["doctor_id", [fn("COUNT", col("Appointment.id")), "patients"], [fn("SUM", col("fee")), "revenue"]],
      include: [{ model: User, as: "doctor", attributes: ["name", "rating"] }],
      group: ["doctor_id", "doctor.id"],
      raw: true,
      nest: true,
    });
    const doctorPerformance = docPerf.map((d) => ({
      name: (d.doctor.name || "").replace("Dr. ", ""),
      patients: Number(d.patients),
      revenue: Number(d.revenue || 0),
      rating: Number(d.doctor.rating || 0),
    }));

    // Monthly trend
    const monthly = await Appointment.findAll({
      attributes: [
        [fn("DATE_FORMAT", col("date"), "%b"), "month"],
        [fn("SUM", literal("CASE WHEN status='confirmed' OR status='completed' THEN 1 ELSE 0 END")), "confirmed"],
        [fn("SUM", literal("CASE WHEN status='cancelled' THEN 1 ELSE 0 END")), "cancelled"],
      ],
      group: [literal("DATE_FORMAT(date, '%b')"), literal("DATE_FORMAT(date, '%Y-%m')")],
      order: [[literal("DATE_FORMAT(date, '%Y-%m')"), "ASC"]],
      raw: true,
    });
    const appointmentTrend = monthly.map((m) => ({
      month: m.month,
      confirmed: Number(m.confirmed),
      cancelled: Number(m.cancelled),
    }));

    // Weekly revenue (last 8 weeks) — simplified mock breakdown
    const revenueWeekly = Array.from({ length: 8 }, (_, i) => ({
      week: `W${i + 1}`,
      revenue: 14000 + i * 800 + Math.round(Math.random() * 4000),
      expenses: 8000 + Math.round(Math.random() * 2000),
    }));

    res.json({
      kpi: {
        patientsToday,
        revenueMonth: Number(totalRevenueRow?.total || 0),
        appointmentsToday,
        activeDoctors,
      },
      dailyPatients,
      appointmentStatusPie,
      doctorPerformance,
      appointmentTrend,
      revenueWeekly,
    });
  } catch (e) { next(e); }
};
