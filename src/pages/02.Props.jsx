// Simple child component that receives props
function Greeting({ name, age }) {
  return (
    <div>
      <p>Hello, my name is {name} and I am {age} years old</p>
    </div>
  )
}

function Props() {
  return (
    <div>
      <h1>Props Example</h1>

      <h2>What are Props?</h2>
      <p>Props are a way to pass data from a parent component to a child component.</p>

      <h2>Example: Greeting Component</h2>
      <Greeting name="Alice" age={25} />
      <Greeting name="Bob" age={30} />
      <Greeting name="Charlie" age={28} />

      <h2>How it works:</h2>
      <pre>
{`// Child component receives props as function parameters
function Greeting({ name, age }) {
  return <p>Hello, my name is {name} and I am {age} years old</p>
}

// Parent component passes data as props
<Greeting name="Alice" age={25} />
<Greeting name="Bob" age={30} />`}
      </pre>
    </div>
  )
}

export default Props
