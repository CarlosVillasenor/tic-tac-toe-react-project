
function Gameboard({ onSquareSelected, board = [], winningCombination }) {
  
  return (
    <ol id='game-board'>
      {/* Render each row of the game board */}
      {board.map((row, rowIndex) => (
        <li key={rowIndex} >
          <ol>
            {row.map(
              (playerSymbol, colIndex) => (
                <li key={colIndex}>
                  <button 
                    className={`cell${playerSymbol ? ` cell-${playerSymbol.toLowerCase()}` : ''}${winningCombination?.some(({ row, col }) => row === rowIndex && col === colIndex) ? ' cell-winning' : ''}`}
                    onClick={() => onSquareSelected(rowIndex, colIndex)} 
                    disabled={playerSymbol !== null}
                    aria-label={playerSymbol ? `Cell ${rowIndex + 1}, ${colIndex + 1}: ${playerSymbol}` : `Play cell ${rowIndex + 1}, ${colIndex + 1}`}
                  >
                    {playerSymbol}
                  </button>
                </li>
              )
            )}
          </ol>
        </li>
      ))}
    </ol>
  );
}

export default Gameboard;
