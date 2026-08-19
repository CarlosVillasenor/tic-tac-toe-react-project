import { useState } from 'react';

function PlayerInfo({ initialName, symbol, isActive, onChangeName }) {
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(initialName);

  /* Handler for the edit button click */
  const handleEditClick = () => {
    // Toggle the isEditing state. The best practice is to use a function, with 
    // this approach we get the current value of isEditing and then toggle it.
    setIsEditing(editing => !editing);

    // If we are switching from editing to not editing, call the onChangeName prop
    if (isEditing) {
      // Notify the parent component of the name change.
      onChangeName(symbol, playerName);
    }
  };

  // Handler for changes in the input field.
  const handleChange = (event) => {
    setPlayerName(event.target.value);
  }

  // Conditional rendering for the player name element.
  let nameElement = <span className='player-name'>{playerName}</span>;

  // If isEditing is true, render an input field instead of the span.
  if (isEditing) {
    nameElement = <input type='text' required value={playerName} onChange={handleChange} />;
  }

  return (
    <li className={isActive ? 'active' : undefined} >
      <span className='player'>
        {nameElement}
        <span className='player-symbol'>{symbol}</span>
      </span>
      <button onClick={handleEditClick} aria-label={`${isEditing ? 'Save' : 'Edit'} ${symbol} player name`}>{isEditing ? 'Save' : 'Edit'}</button>
    </li>
  );
}

export default PlayerInfo;
