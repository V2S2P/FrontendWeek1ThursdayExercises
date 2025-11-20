import React, { useState, useEffect } from 'react';

function JokeComponent() {
    // State to store the joke
    // joke is the current state value(initially empty string), setJoke is a function that updates joke and triggers re-render, useState('') makes React keep this value across renders.
    const [joke, setJoke] = useState('');

    // Refactor fetch logic into a function
    const fetchJoke = () => {
        fetch('https://api.chucknorris.io/jokes/random')
            .then(response => response.json()) // Convert to json
            .then(data => setJoke(data.value)) // update component state with text of joke
            .catch(error => console.error('Error fetching joke:', error));
    };

    // Call it once on component mount
    // Runs on the side after mount
    useEffect(() => {
        fetchJoke();
    }, []); // Empty array [] means: run this effect only once (after initial render)

    // Render the joke
    return (
        <div>
            <p>{joke}</p> {/* injects current state value into DOM, when joke changes, React re-renders this component and new joke appears*/}

            <button onClick={fetchJoke}>
                Get new joke
            </button>
        </div>
    );
}

export default JokeComponent;