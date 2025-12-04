import EffectHooks from "./06.EffectHooks";
import { useState } from "react";
import StateHooks from "./07.StateHooks";
import ContextHooks from "./08.ContextHooks";

function Hooks() {
    const [activeHook, setActiveHook] = useState(null);

    const component = {
        effect : <EffectHooks />,
        state : <StateHooks />,
        context : <ContextHooks />
    }

    const activeComponent = component[activeHook];
    return (
        <>
            <h1>React Hooks</h1>
            <ul>
                <li onClick={() => setActiveHook("effect")}>Effect Hooks</li>
                <li onClick={() => setActiveHook("state")}>State Hooks</li>
                <li onClick={() => setActiveHook("context")}>Context Hooks</li>
            </ul>
            <hr />
            {activeComponent}
        </>
    )
}

export default Hooks;