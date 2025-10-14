import { useCounter } from "./components/hooks/useCounter";

export const MyCounterApp = () => {
  const { counter, handleAdd, handleReset, handleSubtract } = useCounter(5);
  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <h1>Counter: {counter} </h1>

      <div style={{ padding: "20px", display: "flex", gap: "10px" }}>
        <button onClick={handleAdd}>+1</button>
        <button onClick={handleSubtract}>-1</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
};
