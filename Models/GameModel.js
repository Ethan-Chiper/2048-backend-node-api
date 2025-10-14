const mongoose = require('mongoose');

const GameSchema = new mongoose.Schema({
	user_id: {type: String, required: true},
	board: {type: Array, required: true},
	score: {type: Number, default: 0},
	game_over: {type: Boolean, default: false},
	win: {type: Boolean, default: false},
	created_at: {type: Date, default: Date.now}
});

module.exports = mongoose.model('Game', GameSchema);
