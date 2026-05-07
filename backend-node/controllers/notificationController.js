const { Notification } = require("../models");

exports.list = async (req, res, next) => {
  try {
    const rows = await Notification.findAll({
      where: { user_id: req.user.id },
      order: [["createdAt", "DESC"]],
      limit: 100,
    });
    res.json(rows.map((r) => r.toJSON()));
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { user_id, title, body, type = "info", channel = "push" } = req.body;
    const target = user_id || req.user.id;
    const n = await Notification.create({ user_id: target, title, body, type, channel });
    res.status(201).json(n.toJSON());
  } catch (e) { next(e); }
};

exports.markRead = async (req, res, next) => {
  try {
    const n = await Notification.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!n) return res.status(404).json({ error: "Not found" });
    n.is_read = true;
    await n.save();
    res.json(n.toJSON());
  } catch (e) { next(e); }
};

exports.markAllRead = async (req, res, next) => {
  try {
    await Notification.update({ is_read: true }, { where: { user_id: req.user.id, is_read: false } });
    res.json({ ok: true });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    await Notification.destroy({ where: { id: req.params.id, user_id: req.user.id } });
    res.json({ ok: true });
  } catch (e) { next(e); }
};
