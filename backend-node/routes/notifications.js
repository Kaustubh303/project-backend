const router = require("express").Router();
const ctrl = require("../controllers/notificationController");
const { requireAuth } = require("../middleware/auth");

router.get("/", requireAuth, ctrl.list);
router.post("/", requireAuth, ctrl.create);
router.put("/:id/read", requireAuth, ctrl.markRead);
router.post("/read-all", requireAuth, ctrl.markAllRead);
router.delete("/:id", requireAuth, ctrl.remove);

module.exports = router;
