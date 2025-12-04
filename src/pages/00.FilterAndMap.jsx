function FilterAndMap() {
  // Sample data
  const students = [
    { id: 1, name: 'Alice', age: 20, score: 85 },
    { id: 2, name: 'Bob', age: 22, score: 92 },
    { id: 3, name: 'Charlie', age: 21, score: 78 },
    { id: 4, name: 'Diana', age: 20, score: 95 },
    { id: 5, name: 'Eve', age: 23, score: 88 },
  ]

  // Example 1: Filter - Get students with score > 80
  const highScorers = students.filter(student => student.score > 80)

  // Example 2: Map - Transform students to display format
  const studentNames = students.map(student => student.name)

  // Example 3: Filter + Map - Get high scorers and display with scores
  const highScorersList = students
    .filter(student => student.score > 80)
    .map(student => `${student.name} - Score: ${student.score}`)

  return (
    <div className="page">
      <h1>Filter & Map Examples</h1>

      <h2>Example 1: Filter</h2>
      <p>Students with score {'>'} 80:</p>
      <ul>
        {highScorers.map(student => (
          <li key={student.id}>{student.name}</li>
        ))}
      </ul>

      <h2>Example 2: Map</h2>
      <p>All student names:</p>
      <ul>
        {studentNames.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>

      <h2>Example 3: Filter + Map</h2>
      <p>High scorers with their scores:</p>
      <ul>
        {highScorersList.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default FilterAndMap
