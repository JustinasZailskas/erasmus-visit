import { useState } from "react";
import "./App.css";
import {
  UserProfileWithOutPrevState,
  UserProfileWithPrevState,
  TodoList,
} from "./components/PrevStateExample";

const Cars = [
  // Initial list of cars that will be loaded when the button is clicked.
  {
    id: 1,
    make: "AUDI",
    model: "A4",
  },
  {
    id: 2,
    make: "BMW",
    model: "M3",
  },
  {
    id: 3,
    make: "BMW",
    model: "320i",
  },
  {
    id: 4,
    make: "BMW",
    model: "M3",
  },
];

function App() {
  // Simple state for storing one input value.
  const [firstname, setFirstname] = useState("");

  // An object lets us store multiple related values in one state.
  const [personData, setPersonData] = useState({
    firstname: "",
    surname: "",
  });

  // List of cars that changes based on user actions.
  const [cars, setCars] = useState([]);

  // Temporary state for the new car form.
  const [newCar, setNewCar] = useState({
    id: 0,
    make: "",
    model: "",
  });

  const handleInputChange = (e) => {
    // The input name decides which object property should be updated.
    setPersonData({ ...personData, [e.target.name]: e.target.value });
  };

  const handleCarInput = (e) => {
    // Stores new car information from the form inputs.
    setNewCar({ ...newCar, [e.target.name]: e.target.value });
  };

  const addNewCar = () => {
    // Creates a new car object from the entered form values.
    const newCarObj = {
      id: cars.length + 1,
      make: newCar.make,
      model: newCar.model,
    };

    // prevCars makes sure the new car is added to the latest list.
    setCars((prevCars) => [...prevCars, newCarObj]);
  };

  return (
    <>
      {/* The single text input value is stored in firstname state. */}
      <input
        name="name"
        placeholder="Insert name"
        onChange={(e) => setFirstname(e.target.value)}
      />
      <p>My name:{firstname}</p>

      {/* Both inputs use the same handler because their name attributes are different. */}
      <input
        name="firstname"
        placeholder="Insert name"
        onChange={handleInputChange}
      />
      <input
        name="surname"
        placeholder="Insert surname"
        onChange={handleInputChange}
      />
      <p>
        Name: {personData.firstname} Surname: {personData.surname}
      </p>

      {/* This button loads the initial cars list. */}
      <button onClick={() => setCars(Cars)}>Add Cars</button>

      {/* Each car from the cars state is rendered in the list. */}
      {cars.map((car) => (
        <ul>
          <li key={car.id}>
            {car.make} {car.model}
          </li>
        </ul>
      ))}

      {/* New car form. */}
      <input name="make" placeholder="Insert Make" onChange={handleCarInput} />
      <input
        name="model"
        placeholder="Insert model"
        onChange={handleCarInput}
      />
      <button onClick={addNewCar}>Add car</button>

      {/* Extra components show why prevState is useful. */}
      <div>
        <h3>Examples with prevState</h3>
        <UserProfileWithOutPrevState />
        <UserProfileWithPrevState />
        <TodoList />
      </div>
    </>
  );
}

export default App;
