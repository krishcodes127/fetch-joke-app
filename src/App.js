import React, { useState } from "react";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = async () => {
    setLoading(true);
    setError("");
    setJoke(null);

    try {
      const response = await fetch("https://official-joke-api.appspot.com/random_joke/");
      if (!response.ok) {
        throw new Error("Failed to fetch");
      }
      const data = await response.json();
      setJoke(data);
    } catch (err) {
      setError("Could not fetch a joke. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h1>Random Joke</h1>
      <p>Click the button to fetch a fresh one.</p>
      <button onClick={fetchJoke} disabled={loading}>
        {loading ? "Fetching..." : "Fetch joke"}
      </button>

      {error && (
        <>
          <p className="error">{error}</p>
          <button onClick={fetchJoke}>Try again</button>
        </>
      )}

      {!error && !joke && <p>No joke yet.</p>}

      {joke && !error && (
        <p>
          {joke.setup} <br />
          <strong>{joke.punchline}</strong>
        </p>
      )}
    </div>
  );
}

export default App;
