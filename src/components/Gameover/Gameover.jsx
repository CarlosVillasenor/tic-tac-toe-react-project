function Gameover({ winner, onRestart }) {
  return (
    <div id="game-over">
      <h2>Game Over!</h2>
      {winner ? <p>{winner} wins!</p> : <p>It's a draw!</p>}
      <p><button onClick={onRestart}>Play Again</button></p>
    </div>
  );
}

export default Gameover;
