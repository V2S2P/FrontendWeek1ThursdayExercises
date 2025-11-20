import React from "react";
import { persons } from "./file2";

// Child component
function Welcome(props) {
    // Only a single line is returned so we don't need the parentheses.
  return <h1>Hello, {props.name}</h1>;
}

// New child component: renders full person info
function WelcomePerson({person}) {
 // Destructure person for easier acceess
 const { firstName, lastName, email } = person;

 return (
  <div>
    <p>{firstName} {lastName}</p>
    <p>{email}</p>
  </div>
 );
}

// Parent component that uses Welcome three times
function MultiWelcome() {
    // Since we return multiple lines of JSX, we need the return statement with parentheses
  return (
    <div>
      <Welcome name="Sara" />
      <Welcome name="Cahal" />
      <Welcome name="Edith" />

      <h3>Persons:</h3>
      {/* React needs an identifier when see which items have been changed from a list, so we just use index here because our list doesn't have one (which could be id). */}
      {persons.map((p, index) => (
        <WelcomePerson key={index} person={p}></WelcomePerson>
      ))}
    </div>
  );
}

// Export the parent component for App.jsx
export default MultiWelcome;