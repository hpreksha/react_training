import { configureStore, createSlice } from '@reduxjs/toolkit';
import { useDispatch, useSelector, Provider } from 'react-redux';

const counterSlice = createSlice({
    name: 'counter',
    initialState: { count: 0 },
    reducers: {
        increment: (state) => {
            state.count += 1;
        },
        decrement: (state) => {
            state.count -= 1;
        },
        reset: (state) => {
            state.count = 0;
        },
    },
});

// Extract actions
export const { increment, decrement, reset } = counterSlice.actions;

// Create store
const store = configureStore({
    reducer: {
        counter: counterSlice.reducer,
    },
});

// Counter Component
function Counter() {
    const count = useSelector((state) => state.counter.count);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Counter: {count}</h2>
             <button onClick={() => dispatch(increment())}>
                Increment
            </button>
             <button onClick={() => dispatch(decrement())}>
                Decrement
            </button>
             <button onClick={() => dispatch(reset())}>
                Reset
            </button>
        </div>
    );
}

// Main Redux Example Component
function Redux() {
    return (
        <Provider store={store}>
            <div>
                <h1>Redux Example</h1>

                <h3>What is Redux?</h3>
                <p>Redux is a state management library for JavaScript applications</p>

                <h3>Key Concepts:</h3>
                <ul>
                    <li><strong>Store:</strong> Single source of truth for application state</li>
                    <li><strong>Action:</strong> Plain object describing what happened</li>
                    <li><strong>Reducer:</strong> Pure function that updates state based on action</li>
                    <li><strong>Dispatch:</strong> Function to send actions to the store</li>
                </ul>
                <Counter />
                <h3>Redux Benefits:</h3>
                <ul>
                    <li>Centralized state management</li>
                    <li>Predictable state updates</li>
                    <li>Easy debugging with Redux DevTools</li>
                    <li>Better for large applications</li>
                </ul>

                <h3>When to use Redux:</h3>
                <ul>
                    <li>Large application with lots of state</li>
                    <li>Complex state logic</li>
                    <li>Multiple components sharing state</li>
                    <li>Need for state persistence</li>
                </ul>
            </div>
        </Provider>
    );
}

export default Redux;
