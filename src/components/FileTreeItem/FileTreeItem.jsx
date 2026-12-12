import { FileTree } from '../FileTree/FileTree.jsx';
import { useState } from 'react';

export function FileTreeItem({ name, node }) {
  const [isOpen, setIsOpen] = useState(false);
  const isFolder = node.type === 'folder';

  return (

    <li className="file-tree-item">

      {isFolder ? (
        <button onClick={() => setIsOpen(isOpen => !isOpen)}>
          {name} — {node.type}
        </button>

      ) : (
        <span>
          {name} — {node.type}
        </span>
      )}

      {isFolder && isOpen && (
        <FileTree nodes={node.children} />
      )}
    </li>
  );
}
