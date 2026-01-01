import Node from "./Node";

function Canvas({ workflow, setWorkflow }) {
  return (
    <div className="workflow-container">
      <Node node={workflow} setWorkflow={setWorkflow} />
    </div>
  );
}

export default Canvas;
