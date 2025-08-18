import { useState } from 'react';

function App() {
  const [count, setCount] = useState<number>(0);

  const incrementButton = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const decrementButton = () => {
    setCount((prevCount) => prevCount - 1);
  };

  const resetButton = () => {
    setCount(0);
  };

  return (
    <div className="text-center pt-16">
      <h1 className="text-2xl">Counter App</h1>
      <div className="pt-16">
        <p className="text-4xl font-bold">Count: {count}</p>
      </div>
      <div className="pt-16 space-x-2">
        <button
          onClick={incrementButton}
          className="bg-red-500 px-3 py-1 font-bold"
        >
          +
        </button>
        <button
          onClick={decrementButton}
          className="bg-blue-500 px-3 py-1 font-bold"
        >
          -
        </button>
        <button
          onClick={resetButton}
          className="bg-sky-300 px-3 py-1 font-bold"
        >
          0
        </button>
      </div>
    </div>
  );
}

export default App;
