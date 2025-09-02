import React, { useState, useRef } from 'react';

const RenderCounter = () => {
  const [inputValue, setInputValue] = useState('');
  const renderCount = useRef(0);
  renderCount.current += 1;
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  return (
    <div>
      <h1>Component Render Counter</h1>
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="Nhập giá trị"
      />
      <p>Component đã render: {renderCount.current} lần</p>
    </div>
  );
};

export default RenderCounter;
