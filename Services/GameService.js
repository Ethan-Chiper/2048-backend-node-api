const {spawnTile} = require('../Helpers/Utils');

const Service = {
	initializeBoard: (size = 4) => {
		const board = Array.from({length: size}, () => Array(size).fill(0));
		spawnTile(board);
		spawnTile(board);
		return board;
	},

	slideRowLeft: (row) => {
		let filtered = row.filter((num) => num !== 0);
		for (let i = 0; i < filtered.length - 1; i++) {
			if (filtered[i] === filtered[i + 1]) {
				filtered[i] *= 2;
				filtered[i + 1] = 0;
			}
		}
		filtered = filtered.filter((num) => num !== 0);
		while (filtered.length < row.length) filtered.push(0);
		return filtered;
	},

	moveLeft: (board) => board.map((row) => Service.slideRowLeft(row)),

	moveRight: (board) =>
		board.map((row) => Service.slideRowLeft([...row].reverse()).reverse()),

	moveUp: (board) => {
		const size = board.length;
		let newBoard = Array.from({length: size}, () => Array(size).fill(0));
		for (let col = 0; col < size; col++) {
			let column = board.map((row) => row[col]);
			column = Service.slideRowLeft(column);
			for (let row = 0; row < size; row++) newBoard[row][col] = column[row];
		}
		return newBoard;
	},

	moveDown: (board) => {
		const size = board.length;
		let newBoard = Array.from({length: size}, () => Array(size).fill(0));
		for (let col = 0; col < size; col++) {
			let column = board.map((row) => row[col]).reverse();
			column = Service.slideRowLeft(column);
			column.reverse();
			for (let row = 0; row < size; row++) newBoard[row][col] = column[row];
		}
		return newBoard;
	},

	checkGameOver: (board) => {
		const size = board.length;
		for (let i = 0; i < size; i++) {
			for (let j = 0; j < size; j++) {
				if (board[i][j] === 0) return false;
				if (i < size - 1 && board[i][j] === board[i + 1][j]) return false;
				if (j < size - 1 && board[i][j] === board[i][j + 1]) return false;
			}
		}
		return true;
	}
};

module.exports = Service;
