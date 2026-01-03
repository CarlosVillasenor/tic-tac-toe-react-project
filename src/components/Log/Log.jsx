
function Log({ turns }) {
  return (
    <>
      {/* <h3>Turn number - {turns.length}</h3> */}
      <ol id="log">
        {turns.map(turn => (
          <li key={`${turn.square.row}${turn.square.col}`}>
            Player {turn.player} selected row {turn.square.row + 1}, col {turn.square.col + 1}
          </li>
        ))}
      </ol>
    </>
  );
}

export default Log;
