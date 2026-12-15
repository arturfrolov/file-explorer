import { Link } from 'react-router';
import styles from './Breadcrumbs.module.scss';
import { ChevronRight } from 'lucide-react';

export function Breadcrumbs({ segments }) {
  return (
    <nav className={styles.breadcrumbs}>
      <Link to="/">root</Link>

      {segments.map((segment, i) => {
        const url = '/' + segments
          .slice(0, i + 1)
          .map(encodeURIComponent)
          .join('/');

        return (
          <div className={styles.item} key={url}>
            <ChevronRight size={16} />
            <Link to={url}>{segment}</Link>
          </div>
        );
      })}
    </nav>
  );
}
