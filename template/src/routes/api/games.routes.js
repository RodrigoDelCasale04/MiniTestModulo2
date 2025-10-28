const express = require('express');
const router = express.Router();
const { getAllGames, getGames,} = require("../../controllers/games.controllers");


router.get("/", getAllGames);
router.get("/search/:genre/:name",getGames)

module.exports = router;
