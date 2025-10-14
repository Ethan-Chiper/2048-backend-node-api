const Utils = {
	getRandomTileValue: () => (Math.random() < 0.9 ? 2 : 4),

	getEmptyCells: (board) => {
		const empty = [];
		for (let i = 0; i < board.length; i++) {
			for (let j = 0; j < board[i].length; j++) {
				if (board[i][j] === 0) empty.push({x: i, y: j});
			}
		}
		return empty;
	},

	spawnTile: (board) => {
		const emptyCells = Utils.getEmptyCells(board);
		if (emptyCells.length === 0) return board;
		const {x, y} = emptyCells[Math.floor(Math.random() * emptyCells.length)];
		board[x][y] = Utils.getRandomTileValue();
		return board;
	},

	isEmpty: (value) =>
		value === undefined || value === null || value === '' ||
		(Array.isArray(value) && value.length === 0)
};

module.exports = Utils;
