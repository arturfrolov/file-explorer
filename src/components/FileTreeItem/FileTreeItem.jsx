import { FileTree } from '../FileTree/FileTree.jsx';
import { useState } from 'react';
import { Folder, FolderOpen, File, ChevronRight, ChevronDown } from 'lucide-react';
import styles from './FileTreeItem.module.scss';

export function FileTreeItem({ name, node }) {
  const [isOpen, setIsOpen] = useState(false);
  const isFolder = node.type === 'folder';

  const ChevronIcon = isOpen ? ChevronDown : ChevronRight;
  const FolderIcon = isOpen ? FolderOpen : Folder;

  return (

    <li className={styles.item}>

      {isFolder ? (
        <button
          className={styles.folder}
          type="button"
          onClick={() => setIsOpen(isOpen => !isOpen)}
        >
          <ChevronIcon size={16} />
          <FolderIcon size={20} />
          {name}
        </button>

      ) : (
        <span className={styles.file}>
          <File size={20} />
          {name}
        </span>
      )}

      {isFolder && isOpen && (
        <FileTree nodes={node.children} />
      )}
    </li>
  );
}
