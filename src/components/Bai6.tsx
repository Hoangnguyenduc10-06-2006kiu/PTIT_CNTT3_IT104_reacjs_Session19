import React, { useState, useEffect } from 'react';

const KeyTracker = () => {
  const [lastKey, setLastKey] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      setLastKey(event.key);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="container">
      <h1 className="heading">Phím bạn vừa nhấn:</h1>
      <div className="key-container">
        <p className="key">{lastKey}</p>
      </div>
    </div>
  );
};

export default KeyTracker;
