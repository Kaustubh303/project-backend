const router = require("express").Router();
const ctrl = require("../controllers/prescriptionController");
const { requireAuth, requireRole } = require("../middleware/auth");

router.get("/", requireAuth, ctrl.list);
router.post("/", requireAuth, requireRole("doctor", "admin"), ctrl.create);
router.get("/:id", requireAuth, ctrl.get);

module.exports = router;
