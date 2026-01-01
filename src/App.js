import { useState } from "react";
import Canvas from "./components/Canvas";

function App() {
  const [workflow, setWorkflow] = useState({
    id: "start",
    type: "start",
    label: "Start",
    children: []
  });

  return (
    <div>
      {/* Header */}
      <div className="app-header">
        <h1 className="app-title">Workflow Builder</h1>
        <p className="app-subtitle">
          Design, visualize and manage your process flows effortlessly
        </p>
      </div>

      <Canvas workflow={workflow} setWorkflow={setWorkflow} />
    </div>
  );
}

export default App;
