function Node({ node, setWorkflow, parent }) {

  const refresh = () => {
    setWorkflow(prev => ({ ...prev }));
  };

  // Add Action
  const addAction = () => {
    if (node.type === "end") return;

    node.children = [{
      id: Date.now().toString(),
      type: "action",
      label: "New Action",
      children: []
    }];

    refresh();
  };

  // Add Branch
  const addBranch = () => {
    if (node.type === "end") return;

    node.children = [{
      id: Date.now().toString(),
      type: "branch",
      label: "Condition",
      children: [
        {
          id: Date.now() + "T",
          type: "action",
          label: "True",
          children: []
        },
        {
          id: Date.now() + "F",
          type: "action",
          label: "False",
          children: []
        }
      ]
    }];

    refresh();
  };

  // Add End
  const addEnd = () => {
  node.children = [{
    id: Date.now().toString(),
    type: "end",
    label: "End",
    children: []
  }];
  refresh();
};


  // ✏️ Edit label
  const editLabel = (e) => {
    node.label = e.target.value;
    refresh();
  };

  // ❌ DELETE NODE (CORE LOGIC)
  const deleteNode = () => {
    if (!parent) return; // cannot delete root

    const index = parent.children.indexOf(node);

    if (node.children.length > 0) {
      parent.children.splice(index, 1, ...node.children);
    } else {
      parent.children.splice(index, 1);
    }

    refresh();
  };

  return (
    <div className="node-wrapper">
      <div className="node">
        <input value={node.label} onChange={editLabel} />

        <div className="node-buttons">
  <button
    className="action-btn"
    onClick={addAction}
    disabled={node.type === "end"}
  >
    + Action
  </button>

  <button
    className="branch-btn"
    onClick={addBranch}
    disabled={node.type === "end"}
  >
    + Branch
  </button>

  <button
    className="end-btn"
    onClick={addEnd}
  >
    + End
  </button>
</div>


        {parent && (
          <button className="delete-btn" onClick={deleteNode}>
  🗑 Delete
</button>

        )}
      </div>

      {/* CHILDREN */}
      <div className={node.type === "branch" ? "branch-layout" : ""}>
        {node.children &&
          node.children.map(child => (
            <Node
              key={child.id}
              node={child}
              parent={node}
              setWorkflow={setWorkflow}
            />
          ))}
      </div>
    </div>
  );
}

export default Node;
