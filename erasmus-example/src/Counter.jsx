// Import the useState hook from React to store and update the counter value.
import { useState } from "react";
// Import the reusable ActionButton component for the counter buttons.
import ActionButton from "./components/ActionButton.jsx";

// Define the Counter component.
function Counter() {
  // Create a state variable named "count" and initialize it with the value 0.
  const [count, setCount] = useState(0);

  // Return the JSX structure that displays the counter and its control buttons.
  return (
    // Create a section element to group the counter content.
    <section>
      {/* Display the title of the counter section. */}
      <h2>Counter</h2>
      {/* Display the current counter value on the page. */}
      <p id="result">Button clicked: {count} times</p>
      {/* Create a wrapper that keeps the increase and decrease buttons together. */}
      <div className="counter-buttons">
        {/* Render the button that increases the counter value. */}
        <ActionButton
          // Set the text shown inside the button.
          label="Increase"
          // Increase the counter by 1 when the button is clicked.
          onAction={() => setCount((prevCount) => prevCount + 1)}
        />
        {/* Render the button that decreases the counter value. */}
        <ActionButton
          // Set an id so this button can have separate CSS styling.
          id="decrease"
          // Set the text shown inside the button.
          label="Decrease"
          // Decrease the counter by 1 when the button is clicked.
          onAction={() => setCount((prevCount) => prevCount - 1)}
        />
      </div>
    </section>
  );
}

// Export the Counter component so it can be imported and rendered in App.jsx.
export default Counter;
