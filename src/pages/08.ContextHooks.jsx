import { createContext, useContext, useState } from "react";

// Create Theme Context
const ThemeContext = createContext();

// Child Component 1 - Uses context
function Header() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <div>
            <h2>Header Component</h2>
            <p>Current Theme: {theme}</p>
            <button onClick={toggleTheme}>Toggle Theme</button>
        </div>
    );
}

// Child Component 2 - Uses context
function Footer() {
    const { theme } = useContext(ThemeContext);

    return (
        <div>
            <h2>Footer Component</h2>
            <p>Theme from context: {theme}</p>
        </div>
    );
}

// Parent Component - Provides context
function ContextHooks() {
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    const value = { theme, toggleTheme };

    return (
        <div>
            <h1>useContext Hook Example</h1>

            <p>useContext allows you to access data from parent component without prop drilling</p>

            <ThemeContext.Provider value={value}>
                <Header />
                <Footer />
            </ThemeContext.Provider>
        </div>
    );
}

export default ContextHooks;