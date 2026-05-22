import { useContext } from "react";
import { CounterContext } from "../AppGemini";

interface ResponseProps {
  response: string;
}

const ResponseComponent = ({ response }: ResponseProps) => {
  const counter = useContext(CounterContext);
  return (
    <div style={{ marginTop: "20px", whiteSpace: "pre-wrap", color: counter.value % 2 == 0 ? "blue" : "red" }}>
      <strong>Response:</strong> {response}
    </div>
  );
};

export default ResponseComponent;