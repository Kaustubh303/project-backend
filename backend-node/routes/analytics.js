const router = require("express").Router();
const ctrl = require("../controllers/analyticsController");
const { requireAuth, requireRole } = require("../middleware/auth");

router.get("/", requireAuth, requireRole("admin", "doctor"), ctrl.summary);

module.exports = router;
