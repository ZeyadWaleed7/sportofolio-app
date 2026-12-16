import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./AISearch.css";
import Navbar from "../../components/Navbar/Navbar";
import LeftMenu from "../../components/LeftMenu/LeftMenu";

// The Gemini key is read from .env.local (see .env.example) so it never
// lands in the repository. Note: any VITE_ variable is bundled into the
// browser code, so for a public deployment put this call behind a server.
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const MODEL = import.meta.env.VITE_GEMINI_MODEL || "gemini-flash-latest";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

function AISearch() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    if (!API_KEY) {
      setError("AI search isn't set up yet. Add VITE_GEMINI_API_KEY to .env.local and restart the app.");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await axios.post(`${API_URL}?key=${API_KEY}`, {
        contents: [{ parts: [{ text: query }] }],
      });

      const aiResponse =
        response?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response received.";
      setResult(aiResponse);
    } catch (err) {
      setError("Failed to fetch results. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <LeftMenu />
      <div className="search-container">
        <p className="search-title">Welcome to sportofolio AI..</p>
        <p className="search-intro-text">Your personal sports companion revolutionizing the way you train and excel! Sportofolio AI offers tailored diet plans, instant answers to your sports-related queries, and expert insights—all powered by advanced technology. This intelligent assistant bridges the gap between sports and innovation, providing personalized, data-driven solutions to enhance your performance and streamline your journey. Whether you're a player, coach, or enthusiast, Sportofolio AI transforms how you approach fitness, nutrition, and training in the ever-evolving sports industry.</p>
        <form onSubmit={handleSearch} className="ai-search-form">
          <input
            type="text"
            className="ai-search-input"
            placeholder="Ask Sportofolio here..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className={`search-button ${loading ? "disabled" : ""}`}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
        {error && <div className="error-message">{error}</div>}
        {result && (
          <div className="search-result">
            <h2>Sportofolio AI</h2>
            <ReactMarkdown>{result}</ReactMarkdown>
          </div>
        )}
      </div>  
    </div>
  );
}

export default AISearch;
