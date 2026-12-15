import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { FileTree } from './components/FileTree/FileTree.jsx';
import { Breadcrumbs } from './components/Breadcrumbs/Breadcrumbs.jsx';
import getFolder from './utils/getFolder.js';

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const { '*': path } = useParams();
  const segments = path.split('/').filter(Boolean);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/data/fs.json');

        if (!res.ok) {
          throw new Error(`Failed to load data from ${res.status}`);
        }

        const resData = await res.json();

        if (!resData?.root) {
          throw new Error('No data available');
        }

        setData(resData);
      } catch (err) {
        setError(err);
      } finally {
        setIsLoading(false);
      }

    }

    loadData();
  }, []);

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>{error.message}</p>;

  const currentNodes = getFolder(data.root, segments);

  if (!currentNodes) return <p>Folder not found</p>;

  return (<main>
    <Breadcrumbs segments={segments} />
    <FileTree
      nodes={currentNodes}
      parentPath={segments}
    />
  </main>);
}

export default App;
