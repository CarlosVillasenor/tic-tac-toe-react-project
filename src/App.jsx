import PlayerInfo from './components/PlayerInfo/PlayerInfo';
import Gameboard from './components/Gameboard/Gameboard';
import Log from './components/Log/Log';
import { useState } from 'react';
import { WINNING_COMBINATIONS } from './winning-combinations';
import Gameover from './components/Gameover/Gameover';

// Initial player names state.
const PLAYERS = {
  X: 'Player 1',
  O: 'Player 2'
};

// Initial empty game board state.
const GAME_BOARD = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];

// Function to determine the active player based on the game turns.
function deriveActivePlayer(gameTurns) {
  let currentPlayer = 'X';

  // Determine the current player based on previous turns.
  if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }

  return currentPlayer;
}

// Function to determine the winner based on the current game board and player names.
function deriveWinner(gameBoard, playerNames) {
  let winner = null;
  console.log('WINNING_COMBINATIONS:', WINNING_COMBINATIONS);

  // Check for winning combinations. Each combination is an array of three square positions, check if they have the same symbol.
  for (const combination of WINNING_COMBINATIONS) {
    // Destructure the combination to get the symbols in the three squares.
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].col];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].col];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].col];
    console.log('Checking combination:', combination, firstSquareSymbol, secondSquareSymbol, thirdSquareSymbol);

    // Check if all three squares of the combination have the same non-null symbol.
    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      // Get the winner's name from playerNames state.
      winner = playerNames[firstSquareSymbol];
      break; // Exit the loop if a winner is found.
    }
  }

  return winner;
}

function deriveWinningCombination(gameBoard) {
  return WINNING_COMBINATIONS.find((combination) => {
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].col];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].col];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].col];

    return firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSquareSymbol;
  });
}

// Function to derive the current game board from the game turns.
function deriveGameBoard(gameTurns) {
  // Create a deep copy of the initial game board. To avoid mutating the original state.
  let gameBoard = [...GAME_BOARD.map(array => [...array])];

  // Populate the game board based on the game turns.
  for (const turn of gameTurns) {
    // Destructure the turn object to get row, col, and player.
    const { square, player } = turn;
    // Destructure the square object to get row and col.
    const { row, col } = square;
    // Update the game board at the specified row and column with the player's symbol.
    gameBoard[row][col] = player;
  }

  return gameBoard;
}

/* Main application component */
function App() {
  // State to keep track of player names.
  const [playerNames, setPlayerNames] = useState(PLAYERS);
  // State to keep track of the game turns.
  const [gameTurns, setGameTurns] = useState([]);
  // Determine the active player for the current turn.
  const activePlayer = deriveActivePlayer(gameTurns);
  // Derive the current game board from the game turns.
  const gameBoard = deriveGameBoard(gameTurns);

  console.log('Current Game Board:', gameBoard);

  // Determine if there is a winner.
  const winner = deriveWinner(gameBoard, playerNames);
  const winningCombination = deriveWinningCombination(gameBoard);
  // Determine if the game is a draw.
  const hasDraw = gameTurns.length === 9 && !winner;

  // Handler for when a square is selected on the game board.
  function handleSelectedSquare(rowIndex, columnIndex) {
    setGameTurns((prevTurns) => {
      const activePlayer = deriveActivePlayer(prevTurns);
      // Create the updated turns array with the new turn added at the beginning.
      const updatedTurns = [
        { square: { row: rowIndex, col: columnIndex }, player: activePlayer },
        ...prevTurns
      ];

      return updatedTurns;
    });
  };

  // Function to reset the game state.
  function resetGame() {
    console.log('Resetting game...');
    setGameTurns([]);
  }

  function handlePlayerNameChange(playerSymbol, newName) {
    setPlayerNames((prevNames) => ({
      ...prevNames,
      [playerSymbol]: newName
    }));
  }

  return (
    <main>
      <section className='game-shell' aria-labelledby='game-title'>
        <header className='game-header'>
          <div className='brand-mark' aria-hidden='true'>
            <span className='brand-x'>X</span>
            <span className='brand-divider'></span>
            <span className='brand-o'>O</span>
          </div>
          <div>
            <p className='eyebrow'>Classic strategy</p>
            <h1 id='game-title'>Tic-Tac-Toe</h1>
          </div>
        </header>
        <div className='turn-status' aria-live='polite'>
          <span className={`turn-token ${activePlayer.toLowerCase()}`}>{activePlayer}</span>
          <span>Player {activePlayer}'s turn</span>
        </div>
        <div id='game-container'>
        <ol id='players' className='highlight-player' >
          {/* Game players will be rendered here */}
          <PlayerInfo initialName={PLAYERS.X} symbol='X' isActive={activePlayer === 'X'} onChangeName={handlePlayerNameChange} />
          <PlayerInfo initialName={PLAYERS.O} symbol='O' isActive={activePlayer === 'O'} onChangeName={handlePlayerNameChange} />
        </ol>
        { (winner || hasDraw) && 
        (<Gameover winner={winner} onRestart={resetGame} /> )}
        <Gameboard onSquareSelected={handleSelectedSquare} board={gameBoard} winningCombination={winningCombination} />
        </div>
        <Log turns={gameTurns} />
      </section>
    </main>
  )
}

export default App;
