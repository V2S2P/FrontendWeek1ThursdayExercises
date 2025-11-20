//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import upper, { text1, text2, text3 } from "./toupper.js";
import person, { males, females } from './file2.js';
import MultiWelcome from './file3.jsx';
import JokeComponent from './fetching.jsx';

// Put everything that is logic inside a function, whch means make files where you put those functions in and then export them and import them in the "main" .jsx file like this one.
function App() {
  //const [count, setCount] = useState(0)

  // This is object destructuring, we extract firstName and email properties from object person.
  const {firstName, email} = person;
  
  //Using spread syntax (...males, ...females), we copy all properties from object person
  const all1 = [...males, ...females];
  console.log(all1);

  const all2 = [...males, "Kurt", "Helle", ...females, "Tina"];
  console.log(all2);
  
  // Using spread syntax (...person), again copy all properties from object person AND create new variables phone, and friends (and friends will be an array of friends)
  const personV2 = {...person, phone: 1234567, friends: [...males, ...females]};
  console.log(personV2);

  // Everything that is rendered should be in the return statement. 
  return (
    <>
<h2>Ex 1</h2>

<p>{text1}</p>
<p>{text2}</p>
<p>{text3}</p>
<p>{upper("please uppercase me")}</p>

<h2>Ex 2</h2>
<p>{firstName}<br /> {email}</p>

<h2>Ex 3</h2>
<MultiWelcome />

<h1>Ex 4 Fetching jokes</h1>
<JokeComponent />

</>

  );
}

export default App
