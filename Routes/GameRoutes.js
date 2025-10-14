const express = require('express');
const router = express.Router();
const GameController = require('../Controllers/GameController');

router.post('/start', async (req, res) => {
	let response = await GameController.startGame(req);
	res.json(response);
});

router.post('/move', async (req, res) => {
	let response = await GameController.move(req);
	res.json(response);
});

router.get('/state/:user_id', async (req, res) => {
	let response = await GameController.getState(req);
	res.json(response);
});

module.exports = router;
