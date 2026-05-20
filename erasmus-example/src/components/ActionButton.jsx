// Define a reusable button component that receives its behavior and text through props.
function ActionButton({ label, onAction, className = "", id }) {
  // Return the JSX markup for a button element.
  return (
    // Render a regular HTML button.
    <button
      // Set the button type to "button" so it does not submit forms by default.
      type="button"
      // Pass the optional id prop to the button for targeted styling or identification.
      id={id}
      // Combine the default button classes with any extra class name passed from the parent.
      className={`app-button action-button ${className}`}
      // Run the onAction function when the user clicks the button.
      onClick={onAction}
    >
      {/* Display the text received through the label prop inside the button. */}
      {label}
    </button>
  );
}

// Export the ActionButton component so other files can import and use it.
export default ActionButton;
