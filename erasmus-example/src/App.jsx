// Import React hooks used to manage state and run side effects.
import { useEffect, useState } from 'react'
// Import the CSS file that styles this App component.
import './App.css'
// Import the reusable button component used for the theme toggle button.
import ActionButton from './components/ActionButton.jsx'
// Import the Counter component that displays and updates the counter value.
import Counter from './Counter.jsx'

// Define and export the main App component as the default export of this file.
export default function App() {
  // Create a state variable named "theme" and initialize it with the light theme.
  const [theme, setTheme] = useState('light')
  // Check whether the current theme value is exactly "dark".
  const isDarkTheme = theme === 'dark'

  // Run this effect after the component renders and whenever the theme value changes.
  useEffect(() => {
    // Add the "dark-theme" class to the body when dark mode is active, otherwise remove it.
    document.body.classList.toggle('dark-theme', isDarkTheme)
  // Tell React to rerun this effect whenever the theme state changes.
  }, [theme])

  // Return the JSX structure that React will render to the page.
  return (
    // Create the main wrapper for the whole app layout.
    <main className="app-shell">
      {/* Create the visual card/container that holds the counter component. */}
      <div className="container">
        {/* Render the Counter component inside the container. */}
        <Counter />
      </div>
      {/* Create a separate block for the theme button below the container. */}
      <div className="theme-block">
        {/* Render the reusable ActionButton component as the theme toggle button. */}
        <ActionButton
          // Set the button id so CSS can style this specific button.
          id="theme-toggle"
          // Show "Light theme" in dark mode and "Dark theme" in light mode.
          label={isDarkTheme ? 'Light theme' : 'Dark theme'}
          // Change the theme state when the button is clicked.
          onAction={() => setTheme(isDarkTheme ? 'light' : 'dark')}
        />
      </div>
    </main>
  )
}
