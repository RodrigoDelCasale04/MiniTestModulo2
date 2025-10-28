const express = require('express');
const router = express.Router();

router.use("/games", require("./api/games.routes"));

module.exports = router;
