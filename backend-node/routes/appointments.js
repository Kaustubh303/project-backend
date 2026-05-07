const router = require("express").Router();
const ctrl = require("../controllers/appointmentController");
const { requireAuth } = require("../middleware/auth");

router.get("/", requireAuth, ctrl.list);
router.post("/", requireAuth, ctrl.create);
router.put("/:id", requireAuth, ctrl.update);
router.delete("/:id", requireAuth, ctrl.cancel);

module.exports = router;
