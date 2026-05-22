import { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import ResponseComponent from "./components/ResponseComponent";
import { createContext } from "react";

const genAI = new GoogleGenerativeAI('AIzaSyCgO13Km0qb_G5_SE2o8qbN6GS3cjY4fmU');

export const CounterContext = createContext<{ value: number }>({ value: 0 });

function AppGemini() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [counter, setCounter] = useState(0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResponse("");

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
      setCounter(counter + 1);
      const result = await model.generateContent(prompt);
      setResponse(result.response.text());
    } catch (error) {
      setResponse("Error generating content. Check your API key.");
      console.error(error);
    }
    setLoading(false);
  }

  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>Gemini Simple Demo</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder=""
          style={{ width: "300px", padding: "10px" }}
        />
        <button type="submit" style={{ padding: "10px" }} disabled={loading}>
          {loading ? "Thinking..." : "Submit"}
        </button>
      </form>

      <CounterContext.Provider value={{ value: counter }}>
        <ResponseComponent response={response} />
      </CounterContext.Provider>


      <p>O número de pedidos até à data foi de {counter}</p>

    </div>
  );
}

export default AppGemini;
