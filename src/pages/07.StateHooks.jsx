// useReducer = useState + reducer()
import { useReducer, useState } from "react";

// Reducer function to handle form state
function formReducer(state, action) {
    switch (action.type) {
        case "SET_FIRSTNAME":
            return { ...state, firstName: action.payload };
        case "SET_LASTNAME":
            return { ...state, lastName: action.payload };
        case "SET_AGE":
            return { ...state, age: action.payload };
        case "RESET":
            return { firstName: "", lastName: "", age: "" };
        default:
            return state;
    }
}

function StateHooks() {
    const initialState = { firstName: "", lastName: "", age: "" };
    const [formState, dispatch] = useReducer(formReducer, initialState);
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        if (formState.firstName.trim() === "") newErrors.firstName = "First name is required";
        if (formState.lastName.trim() === "") newErrors.lastName = "Last name is required";
        if (formState.age.trim() === "") newErrors.age = "Age is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            alert(`Form submitted!\nName: ${formState.firstName} ${formState.lastName}\nAge: ${formState.age}`);
            dispatch({ type: "RESET" });
            setErrors({});
        }
    };

    return (
        <div>
            <h1>useReducer with useState Form Example</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>First Name: </label>
                    <input
                        type="text"
                        value={formState.firstName}
                        onChange={(e) => dispatch({ type: "SET_FIRSTNAME", payload: e.target.value })}
                    />
                    {errors.firstName && <p style={{ color: "red" }}>{errors.firstName}</p>}
                </div>

                <div>
                    <label>Last Name: </label>
                    <input
                        type="text"
                        value={formState.lastName}
                        onChange={(e) => dispatch({ type: "SET_LASTNAME", payload: e.target.value })}
                    />
                    {errors.lastName && <p style={{ color: "red" }}>{errors.lastName}</p>}
                </div>

                <div>
                    <label>Age: </label>
                    <input
                        type="number"
                        value={formState.age}
                        onChange={(e) => dispatch({ type: "SET_AGE", payload: e.target.value })}
                    />
                    {errors.age && <p style={{ color: "red" }}>{errors.age}</p>}
                </div>

                <button type="submit">Submit</button>
            </form>

            <h2>Current State:</h2>
            <pre>{JSON.stringify(formState, null, 2)}</pre>
        </div>
    );
}

export default StateHooks;