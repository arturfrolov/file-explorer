export function FileTree({ nodes }) {
  function traverseTree(data, depth = 0) {

    Object.entries(data).forEach(([name, node]) => {
      console.log(`${'  '.repeat(depth)}${name}`, `${node.type}`);

      if (node.type === 'folder') {
        traverseTree(node.children, depth + 1);
      }
    });
  }

  // traverseTree(nodes);

  console.log(nodes);

  return <div className="file-tree">
    <ul className="file-tree__list">
      {Object.entries(nodes).map(([name, node]) => (
        <li key={name}>
          {name}
        </li>
      ))}
    </ul>
  </div>;
}
