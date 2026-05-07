const router = require("express").Router();

router.use("/auth", require("./auth"));
router.use("/doctors", require("./doctors"));
router.use("/patients", require("./patients"));
router.use("/receptionists", require("./receptionists"));
router.use("/appointments", require("./appointments"));
router.use("/prescriptions", require("./prescriptions"));
router.use("/queue", require("./queue"));
router.use("/notifications", require("./notifications"));
router.use("/analytics", require("./analytics"));

router.get("/", (req, res) => res.json({ ok: true, name: "MediVault API", version: "1.0.0" }));

module.exports = router;
