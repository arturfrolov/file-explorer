import { FileTreeItem } from '../FileTreeItem/FileTreeItem.jsx';

export function FileTree({ nodes }) {
  return (
    <ul className="file-tree-list">
      {Object.entries(nodes).map(([name, node]) => (
        <FileTreeItem key={name} name={name} node={node} />
      ))}
    </ul>);
}
