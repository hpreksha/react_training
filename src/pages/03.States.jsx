import { useState } from "react";
function States() {
    let count = 0;
    const [stateCount, setStateCount] = useState(10);
    const [inputValue, setInputValue] = useState("");

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    return (
        <div>
            <h1>States Example</h1>
            <h2>Example 1 : Without States</h2>
            <button onClick={() => { count++; console.log("Example 1 : Without States -> Count : ", count) }}>Increment Count</button>
            <p>Count : {count}</p>

            <h2>Example 2 : With States</h2>
            <button onClick={() => {setStateCount(stateCount + 1)}}>Increment StateCount</button>
            <p>StateCount : {stateCount}</p>

            <h2>Example 3 : Input Field Example</h2>
            <input 
                type="text" 
                value={inputValue} 
                onChange={handleInputChange}
                placeholder="Type something..."
            />
            <p>You typed: {inputValue}</p>
        </div>
    )
}

export default States;