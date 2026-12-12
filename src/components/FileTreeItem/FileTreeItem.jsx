import { FileTree } from '../FileTree/FileTree.jsx';

export function FileTreeItem({ name, node }) {
  return (
    <li className="file-tree-item">
      {name} — {node.type}

      {node.type === 'folder' && (
        <FileTree nodes={node.children} />
      )}
    </li>
  );
}
