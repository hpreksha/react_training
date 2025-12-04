function EventHandlers() {
  let text='';
  function handleClickEvent() {
   alert('Button Clicked');
  }
  return (
    <div className="page">
      <h1>EventHandlers Examples</h1>
      <h2>Example 1: Simple onClick()</h2>
      <button onClick= {handleClickEvent}>Click</button>

      {/* Triggers fuction immediately */}
      {/* <button onClick= {handleClickEvent()}>Click</button> */}

      <h2>Example 2: Event Object</h2>
      <div onClick={() => console.log("DIV clicked")}>
        <button onClick={(e) => {
          e.stopPropagation();
          console.log("Button clicked");
        }}>
          Click me
        </button>
      </div>
      {/* onClickCapture
      Capture phase (top → down)
      Bubble phase (bottom → up) */}

    </div>
  )
}

export default EventHandlers
