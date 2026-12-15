import { FileTreeItem } from '../FileTreeItem/FileTreeItem.jsx';
import styles from './FileTree.module.scss';

export function FileTree({ nodes, parentPath }) {
  return (
    <ul className={styles.list}>
      {Object.entries(nodes).map(([name, node]) => (
        <FileTreeItem
          key={name}
          name={name}
          node={node}
          parentPath={parentPath}
        />
      ))}
    </ul>);
}
