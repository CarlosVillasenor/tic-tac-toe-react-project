
function Gameboard({ onSquareSelected, board = [] }) {
  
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
                    onClick={() => onSquareSelected(rowIndex, colIndex)} 
                    disabled={playerSymbol !== null}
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
