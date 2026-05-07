const router = require("express").Router();
const ctrl = require("../controllers/receptionistController");
const { requireAuth, requireRole } = require("../middleware/auth");

router.get("/", requireAuth, requireRole("admin"), ctrl.list);
router.post("/", requireAuth, requireRole("admin"), ctrl.create);
router.put("/:id", requireAuth, requireRole("admin"), ctrl.update);
router.delete("/:id", requireAuth, requireRole("admin"), ctrl.remove);

module.exports = router;
