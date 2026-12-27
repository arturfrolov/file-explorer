import { FileTree } from '../FileTree/FileTree.jsx';
import { useState } from 'react';
import { Link } from 'react-router';
import { Folder, FolderOpen, File, ChevronRight, ChevronDown } from 'lucide-react';
import styles from './FileTreeItem.module.scss';

export function FileTreeItem({ name, node, parentPath }) {
  const [isOpen, setIsOpen] = useState(false);
  const isFolder = node.type === 'folder';
  const nodePath = [...parentPath, name];
  const folderUrl = `/${nodePath.map(encodeURIComponent).join('/')}`;

  const ChevronIcon = isOpen ? ChevronDown : ChevronRight;
  const FolderIcon = isOpen ? FolderOpen : Folder;

  return (

    <li className={styles.item}>

      {isFolder ? (
        <div className={styles.folder}>
          <button
            className={styles.toggle}
            type="button"
            onClick={() => setIsOpen(isOpen => !isOpen)}
          >
            <ChevronIcon size={16} />
          </button>

          <Link
            to={folderUrl}
            className={styles.link}
          >
            <FolderIcon size={20} />
            {name}
          </Link>
        </div>
      ) : (
        <span className={styles.file}>
          <File size={20} />
          {name}
        </span>
      )}

      {isFolder && isOpen && (
        <FileTree
          nodes={node.children}
          parentPath={nodePath}
        />
      )}
    </li>
  );
}
