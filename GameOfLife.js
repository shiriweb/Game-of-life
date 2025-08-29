class GameOfLife {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.board = this.makeBoard();
  }

  /**
   * Returns a 2D Array
   */

  makeBoard() {
    // TODO: Create and return an 2D Array
    // with `this.heigh` as rows and `this.width` as cols.
    // For example, given a height of 4 and a width of 3, it will generate:
    // [
    //  [0, 0, 0],
    //  [0, 0, 0],
    //  [0, 0, 0],
    //  [0, 0, 0],
    // ]
    return new Array(this.height)
      .fill()
      .map(() => new Array(this.width).fill(0));
  }

  tdsExists(row, col) {
    return row >= 0 && row < this.height && col >= 0 && col < this.width;
  }

  gettds(row, col) {
    if (this.tdsExists(row, col)) {
      return this.board[row][col];
    } else {
      return 0;
    }
  }

  settds(value, row, col) {
    if (this.tdsExists(row, col)) {
      this.board[row][col] = value;
    }
  }

  toggletds(row, col) {
    this.settds(this.gettds(row, col), row, col);
  }

  forEachTd(iterator) {
    for (let row = 0; row < this.height; row++) {
      for (let col = 0; col < this.width; col++) {
        iterator(row, col);
      }
    }
  }

  /**
   * Return the amount of living neighbors around a given coordinate.
   */

  livingNeighbors(row, col) {
    // TODO: Return the count of living neighbors.
    return (
      this.gettds(row - 1, col - 1) +
      this.gettds(row - 1, col) +
      this.gettds(row - 1, col + 1) +
      this.gettds(row, col - 1) +
      this.gettds(row, col + 1) +
      this.gettds(row + 1, col - 1) +
      this.gettds(row + 1, col) +
      this.gettds(row + 1, col + 1)
    );
  }

  conwayRule(td, livingNeighbors) {
    let isAlive = td === 1;
    if (isAlive) {
      if (livingNeighbors === 2 || livingNeighbors === 3) {
        return 1;
      } else {
        return 0;
      }
    } else if (livingNeighbors === 3) {
      return 1;
    } else {
      return 0;
    }
  }

  /**
   * Given the present board, apply the rules to generate a new board
   */

  tick() {
    const newBoard = this.makeBoard();
    // TODO: Here is where you want to loop through all the cells
    // on the existing board and determine, based on it's neighbors,
    // whether the cell should be dead or alive in the new board
    // (the next iteration of the game)
    //
    // You need to:
    // 1. Count alive neighbors for all cells
    // 2. Set the next state of all cells in newBoard,
    // based on their current alive neighbors
    this.forEachTd((row, col) => {
      const livingNeighbors = this.livingNeighbors(row, col);
      const nexttd = this.conwayRule(this.gettds(row, col), livingNeighbors);
      newBoard[row][col] = nexttd;
    });
    this.board = newBoard;
  }
}
