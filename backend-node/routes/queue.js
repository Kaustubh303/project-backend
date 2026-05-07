const router = require("express").Router();
const ctrl = require("../controllers/queueController");
const { requireAuth, requireRole } = require("../middleware/auth");

router.get("/", requireAuth, ctrl.list);
router.post("/", requireAuth, requireRole("receptionist", "admin"), ctrl.add);
router.post("/advance", requireAuth, requireRole("receptionist", "admin"), ctrl.advance);

module.exports = router;
