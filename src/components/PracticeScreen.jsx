import React from 'react';

function PracticeScreen({ progression, current, total, onNext, onFinish }) {
  return (
    <div className="practice-screen">
      <div className="counter">
        {current}/{total}
      </div>
      <div className="progression-display">{progression}</div>
      {current < total ? (
        <button onClick={onNext} className="next-button">
          Next
        </button>
      ) : (
        <button onClick={onFinish} className="next-button">
          Finish
        </button>
      )}
    </div>
  );
}

export default PracticeScreen;
