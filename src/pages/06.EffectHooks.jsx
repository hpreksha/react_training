// hooks : useEffect

// useEffect : synchronize a component with an external system. Shouldn't be used if not external system or component is linked.
// useEffect(setup, dependencies?) - run on first render and when dependencies changes, also there can be cleapup function on change -> cleanup(), setup().
// dependencies = [] -> run only on first render
// no dependencies -> run on every render
// useEffect(() => {
//   setCount(count + 1);    --> infinite loop
// }, [count]); 
// runs after render is committed to screen/ after painting

// useLayoutEffect = useEffect but runs before painting. And might hurt performance(useLayoutEffect blocks paint. Heavy synchronous work here causes jank).
// Use it when you must measure DOM and immediately update the render to avoid visual jumps (tooltips, popovers, scroll positioning, animations that must start from computed layout).

// useInsertionEffect is a special React Hook that lets you insert styles into the DOM before any layout or paint happens.
// useInsertionEffect -> useLayoutEffect -> useEffect
import { useEffect, useState, useLayoutEffect, useRef, useInsertionEffect } from "react";

// Example 1: Runs when dependency changes
function Example1() {
    const [count, setCount] = useState(0);
    const [doubled, setDoubled] = useState(0);

    useEffect(() => {
        console.log("Subscribed!");
        console.log("Count changed, recalculating doubled");
        setDoubled(count * 2);
        return () => {
            console.log("Cleanup - Unsubscribed!");
        }
    }, [count]);

    return (
        <div>
            <h3>With Dependency Array (Runs when dependency changes)</h3>
            <p>Count: {count}</p>
            <p>Doubled: {doubled}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
}

function Example2() {
    const boxRef = useRef(null);
    const [width, setWidth] = useState(0);

    useLayoutEffect(() => {
        // 🔍 Measure DOM BEFORE browser paints anything
        const boxWidth = boxRef.current.getBoundingClientRect().width;
        setWidth(boxWidth);
    }, []);

    return (
        <div>
            <h3>useLayoutEffect DOM Example</h3>

            {/* The element we want to measure */}
            <div
                ref={boxRef}
                style={{
                    width: "60%",
                    padding: "20px",
                    background: "lightblue",
                    marginBottom: "10px",
                }}
            >
                Resize your window to see measured width on first paint
            </div>

            <p>Measured width: {width}px</p>
        </div>
    );
}

function Example3() {
  useInsertionEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .box {
        padding: 20px;
        background: lightcoral;
        color: white;
        border-radius: 8px;
      }
    `;
    document.head.appendChild(style);

    return () => document.head.removeChild(style);
  }, []);

  return <div className="box">Hello</div>;
}


function EffectHooks() {
    const [activeExample, setActiveExample] = useState(null);

    return (
        <div>
            <h2>useEffect Hook Examples</h2>
            <div>
                <button onClick={() => setActiveExample(1)}>useEffect</button>
                <button onClick={() => setActiveExample(2)}>useLayoutEffect</button>
                <button onClick={() => setActiveExample(3)}>useInsertionEffect</button>
            </div>
            
            <hr />
            
            {activeExample === 1 && <Example1 />}
            {activeExample === 2 && <Example2 />}
            {activeExample === 3 && <Example3 />}
        </div>
    )
}

export default EffectHooks;