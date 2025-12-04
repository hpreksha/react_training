import React, { Component } from 'react';

class ReactLifecycleMethods extends Component {
    constructor(props) {
        super(props);
        this.state = { count: 0};
        console.log("1. Constructor - Component is being initialized");
    }

    static getDerivedStateFromProps(props, state) {
        console.log("2. getDerivedStateFromProps - Update state from props");
        return null;
    }

    componentDidMount() {
        console.log("3. componentDidMount - Component has been mounted to the DOM");
        // Note: setState here triggers update lifecycle (causes re-render)
        // this.setState({ message: "Component is ready!" });
    }

    shouldComponentUpdate(nextProps, nextState) {
        // compare with this.state.count.
        console.log("4. shouldComponentUpdate - Decide if component should update", nextProps, nextState);
        return true;
    }

    getSnapshotBeforeUpdate(prevProps, prevState) {
        console.log("5. getSnapshotBeforeUpdate - Capture info before DOM update", prevProps, prevState);
        return null;
    }

    componentDidUpdate(prevProps, prevState) {
        console.log("6. componentDidUpdate - Component has been updated");
        console.log("Previous count:", prevState.count);
        console.log("Current count:", this.state.count);
    }

    componentWillUnmount() {
        console.log("7. componentWillUnmount - Component is about to be removed from DOM");
    }

    handleIncrement = () => {
        this.setState({ count: this.state.count + 1 });
    }

    render() {
        console.log("render() - Component is rendering");
        return (
            <div>
                <h1>React Lifecycle Methods Example</h1>
                
                <h2>Counter: {this.state.count}</h2>
                <button onClick={this.handleIncrement}>Increment</button>
                <h3>Lifecycle Phases:</h3>
                <ol>
                    <li><strong>Constructor</strong> - Initialize state and bind methods</li>
                    <li><strong>getDerivedStateFromProps</strong> - Update state based on props</li>
                    <li><strong>render()</strong> - Return JSX to be rendered</li>
                    <li><strong>componentDidMount</strong> - Called after component renders, good for API calls</li>
                    <li><strong>shouldComponentUpdate</strong> - Decide if component should re-render (optimization)</li>
                    <li><strong>getSnapshotBeforeUpdate</strong> - Capture info before DOM changes</li>
                    <li><strong>componentDidUpdate</strong> - Called after state or props change</li>
                    <li><strong>componentWillUnmount</strong> - Cleanup before component is removed</li>
                </ol>
            </div>
        );
    }
}

export default ReactLifecycleMethods;