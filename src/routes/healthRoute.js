router.get("/live", (req, res) => res.send("OK"));
router.get("/ready", (req, res) => res.send("READY"));