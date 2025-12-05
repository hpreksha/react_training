import { lazy, Suspense, useState } from "react";
import ComponentA from "./ComponentA";

const LazyComponentA = lazy(() => import("./LazyComponentA"));

function LoadingFallback() {
    return <p>Loading component...</p>;
}

function LazyLoading() {
    const [showRegular, setShowRegular] = useState(false);
    const [showLazy, setShowLazy] = useState(false);

    return (
        <div>
            <h1>Lazy Loading Example</h1>

            <h2>Without Lazy Loading</h2>
            <p>Components are loaded immediately (larger bundle)</p>
            <button onClick={() => setShowRegular(!showRegular)}>
                {showRegular ? "Hide" : "Show"} Regular Components
            </button>
            {showRegular && (
                <div>
                    <ComponentA />
                </div>
            )}

            <hr />

            <h2>With Lazy Loading</h2>
            <p>Components are loaded only when needed (smaller initial bundle)</p>
            <button onClick={() => setShowLazy(!showLazy)}>
                {showLazy ? "Hide" : "Show"} Lazy Components
            </button>
            {showLazy && (
                <Suspense fallback={<LoadingFallback />}>
                    <LazyComponentA />
                </Suspense>
            )}

            <hr />

            <h3>How Lazy Loading Works:</h3>
            <h3>Benefits of Lazy Loading:</h3>
            <ul>
                <li>Reduces initial bundle size</li>
                <li>Components load on-demand</li>
                <li>Better performance for large apps</li>
                <li>Improves first page load time</li>
            </ul>
        </div>
    );
}

export default LazyLoading;
