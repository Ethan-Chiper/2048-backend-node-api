/* eslint-disable unicorn/prefer-ternary */
const {isEmpty, spawnTile} = require('../Helpers/Utils');
const GameRepository = require('../Repository/GameRepository');
const GameService = require('../Services/GameService');

const Controllers = {
	/**
	 * Start New Game
	 * @param request
	 */
	startGame: async (request) => {
		try {
			let data = request.body;

			if (isEmpty(data?.user_id)) {
				return {error: true, message: 'user_id is required'};
			}

			let board = GameService.initializeBoard(data?.size ?? 4);
			let gameData = {
				user_id: data.user_id,
				board: board,
				score: 0
			};

			let game = await GameRepository.createGame(gameData);
			if (!isEmpty(game)) {
				return {error: false, message: 'Game started', data: game};
			}
			return {error: true, message: 'Failed to create game'};
		} catch (error) {
			return {error: true, message: error.message};
		}
	},

	/**
	 * Apply Move
	 * @param request
	 */
	move: async (request) => {
		try {
			let data = request.body;

			if (isEmpty(data?.user_id) || isEmpty(data?.direction)) {
				return {error: true, message: 'user_id and direction are required'};
			}

			let game = await GameRepository.findOneGame({user_id: data.user_id});
			if (isEmpty(game)) {
				return {error: true, message: 'Game not found'};
			}

			let newBoard;
			switch (data.direction) {
				case 'left':
					newBoard = GameService.moveLeft(game.board);
					break;
				case 'right':
					newBoard = GameService.moveRight(game.board);
					break;
				case 'up':
					newBoard = GameService.moveUp(game.board);
					break;
				case 'down':
					newBoard = GameService.moveDown(game.board);
					break;
				default:
					return {error: true, message: 'Invalid direction'};
			}

			spawnTile(newBoard);
			let gameOver = GameService.checkGameOver(newBoard);
			let win = newBoard.flat().includes(2048);

			let updatedGame = await GameRepository.updateGame(
				{user_id: data.user_id},
				{board: newBoard, game_over: gameOver, win: win}
			);

			return {error: false, message: 'Move applied successfully', data: updatedGame};
		} catch (error) {
			return {error: true, message: error.message};
		}
	},

	/**
	 * Get Game State
	 * @param request
	 */
	getState: async (request) => {
		try {
			let {user_id} = request.params;
			if (isEmpty(user_id)) {
				return {error: true, message: 'user_id is required'};
			}
			let game = await GameRepository.findOneGame({user_id});
			if (isEmpty(game)) {
				return {error: true, message: 'No active game found'};
			}
			return {error: false, message: 'Game state fetched', data: game};
		} catch (error) {
			return {error: true, message: error.message};
		}
	}
};

module.exports = Controllers;