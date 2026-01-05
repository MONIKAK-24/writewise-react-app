import React, { useState } from "react";

function App() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("Blog");
  const [tone, setTone] = useState("Professional");
  const [level, setLevel] = useState("Beginner");
  const [ideas, setIdeas] = useState([]);
  const [price, setPrice] = useState(0);

  const generateIdeas = () => {
    if (!topic) {
      alert("Please enter a topic");
      return;
    }

    let generatedIdeas = [];
    let wordCount = 0;

    if (platform === "Blog") {
      generatedIdeas = [
        `10 ${tone} tips to master ${topic}`,
        `A complete guide to ${topic}`,
        `Why ${topic} is important in 2026`
      ];
      wordCount = 1000;
    } else if (platform === "Instagram") {
      generatedIdeas = [
        `${topic} – explained in 3 slides`,
        `One mistake everyone makes in ${topic}`,
        `Quick hack to improve ${topic}`
      ];
      wordCount = 200;
    } else if (platform === "LinkedIn") {
      generatedIdeas = [
        `What ${topic} taught me professionally`,
        `Why professionals should care about ${topic}`,
        `${topic}: lessons from experience`
      ];
      wordCount = 400;
    }

    let rate = 1;
    if (level === "Intermediate") rate = 2;
    if (level === "Expert") rate = 3;

    setIdeas(generatedIdeas);
    setPrice(wordCount * rate);
  };

  return (
    <div style={styles.container}>
      <h1>WriteWise – AI Content Idea Generator</h1>

      <input
        style={styles.input}
        type="text"
        placeholder="Enter your topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <select style={styles.input} onChange={(e) => setPlatform(e.target.value)}>
        <option>Blog</option>
        <option>Instagram</option>
        <option>LinkedIn</option>
      </select>

      <select style={styles.input} onChange={(e) => setTone(e.target.value)}>
        <option>Professional</option>
        <option>Casual</option>
        <option>Persuasive</option>
      </select>

      <select style={styles.input} onChange={(e) => setLevel(e.target.value)}>
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Expert</option>
      </select>

      <button style={styles.button} onClick={generateIdeas}>
        Generate Ideas
      </button>

      {ideas.length > 0 && (
        <div style={styles.card}>
          <h3>Generated Ideas</h3>
          <ul>
            {ideas.map((idea, index) => (
              <li key={index}>{idea}</li>
            ))}
          </ul>
          <p><b>Suggested Price:</b> ₹{price}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    textAlign: "center",
    fontFamily: "Arial"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0"
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    cursor: "pointer",
    marginTop: "10px"
  },
  card: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f1f5f9",
    borderRadius: "8px",
    textAlign: "left"
  }
};

export default App;
