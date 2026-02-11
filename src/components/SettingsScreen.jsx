import React from 'react';

function SettingsScreen({ onStart }) {
  const [mode, setMode] = React.useState('major');
  const [order, setOrder] = React.useState('random');

  const handleSubmit = (e) => {
    e.preventDefault();
    onStart({ mode, order });
  };

  return (
    <div className="settings-screen">
      <h1>Chord Progression Practice</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Mode:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="mode"
                value="major"
                checked={mode === 'major'}
                onChange={(e) => setMode(e.target.value)}
              />
              Major
            </label>
            <label>
              <input
                type="radio"
                name="mode"
                value="minor"
                checked={mode === 'minor'}
                onChange={(e) => setMode(e.target.value)}
              />
              Minor
            </label>
          </div>
        </div>
        <div className="form-group">
          <label>Sequence Order:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="order"
                value="random"
                checked={order === 'random'}
                onChange={(e) => setOrder(e.target.value)}
              />
              Random
            </label>
            <label>
              <input
                type="radio"
                name="order"
                value="fourths"
                checked={order === 'fourths'}
                onChange={(e) => setOrder(e.target.value)}
              />
              Circle of Fourths
            </label>
            <label>
              <input
                type="radio"
                name="order"
                value="fifths"
                checked={order === 'fifths'}
                onChange={(e) => setOrder(e.target.value)}
              />
              Circle of Fifths
            </label>
          </div>
        </div>
        <button type="submit" className="start-button">
          Start
        </button>
      </form>
    </div>
  );
}

export default SettingsScreen;
