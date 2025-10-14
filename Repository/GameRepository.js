const GameModel = require('../Models/GameModel');
const Repository = {
	/**
	 * Create new game
	 * @param gameData
	 */
	createGame: async (gameData) => {
		try {
			let result = await GameModel.create(gameData);
			return result;
		} catch (error) {
			throw new Error(error.message);
		}
	},

	/**
	 * Find game by user_id
	 * @param filter
	 */
	findOneGame: async (filter) => {
		try {
			let result = await GameModel.findOne(filter);
			return result;
		} catch (error) {
			throw new Error(error.message);
		}
	},

	/**
	 * Update game by user_id
	 * @param filter
	 * @param updateData
	 */
	updateGame: async (filter, updateData) => {
		try {
			let result = await GameModel.findOneAndUpdate(filter, updateData, {new: true});
			return result;
		} catch (error) {
			throw new Error(error.message);
		}
	}
};

module.exports = Repository;
