import { useState } from "react";

function Counter() {
  // count stores the current counter value.
  const [count, setCount] = useState(0);

  const increment = () => {
    // prevCount always contains the latest state value.
    setCount((prevCount) => prevCount + 1);
  };

  const decrement = () => {
    // Functional state updates are useful when the new value depends on the old one.
    setCount((prevCount) => prevCount - 1);
  };

  return (
    <div>
      <p>Number: {count}</p>
      <button onClick={increment}>UP</button>
      <button onClick={decrement}>DOWN</button>
    </div>
  );
}

function UserProfileWithOutPrevState() {
  // In this example, user state is an object with a name and age.
  const [user, setUser] = useState({ name: "Jonas", age: 25 });

  const updateAge = () => {
    // This overwrites the whole object, so the name property is lost.
    setUser({ age: 26 });
  };

  return (
    <div>
      <p>
        Name: {user.name}, Age: {user.age}
      </p>
      <button onClick={updateAge}>Change age</button>
    </div>
  );
}

function UserProfileWithPrevState() {
  // This uses prevState, so previous object properties can be preserved.
  const [user, setUser] = useState({ name: "Jonas", age: 25 });

  const updateAge = () => {
    // ...prevUser copies existing properties, while age is updated separately.
    setUser((prevUser) => ({
      ...prevUser,
      age: prevUser.age + 1,
    }));
  };

  return (
    <div>
      <p>
        Name: {user.name}, Age: {user.age}
      </p>
      <button onClick={updateAge}>Change age</button>
    </div>
  );
}

function TodoList() {
  // tasks stores an array of task names.
  const [tasks, setTasks] = useState(["First task"]);

  const addTask = () => {
    // prevTasks lets us add a new task without losing previous ones.
    setTasks((prevTasks) => [...prevTasks, "New Task"]);
  };

  return (
    <div>
      <ul>
        {/* Each task from the array is rendered as a list item. */}
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

export {
  Counter,
  UserProfileWithOutPrevState,
  UserProfileWithPrevState,
  TodoList,
};
