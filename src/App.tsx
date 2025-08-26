import "./App.css";
import { decrement, increment } from "./redux/features/counter/counterSlice";
import { useAppDispatch, useAppSelector } from "./redux/hook";

function App() {
  const dispatch = useAppDispatch();

  const { count } = useAppSelector((state) => state.counter);

  const handleIncrement = (num: number) => {
    dispatch(increment({num: num}));
  };

  const handleDecrement = (num: number) => {
    dispatch(decrement(num));
  };

  return (
    <>
      <div>
        <h1>Counter with Redux</h1>

        <button onClick={() => handleDecrement(1)}>Decrement</button>
        <span>{count}</span>
        <button onClick={() => handleIncrement(1)}>Increment</button>
        <button onClick={() => handleIncrement(5)}>Increment by 5</button>
      </div>
    </>
  );
}

export default App;
