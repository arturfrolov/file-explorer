import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { FileTree } from './components/FileTree/FileTree.jsx';
import { Breadcrumbs } from './components/Breadcrumbs/Breadcrumbs.jsx';

function getFolder(nodes, segments) {
  let currentNodes = nodes;

  for (const segment of segments) {
    const node = currentNodes[segment];
    if (!node || node.type !== 'folder') return null;

    currentNodes = node.children;
  }

  return currentNodes;
}

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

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

        setData(resData);
      } catch (err) {
        setError(err);
      }

    }

    loadData();
  }, []);

  if (error) {
    return <p>{error.message}</p>;
  }

  if (!data) {
    return <p>Loading...</p>;
  }

  const currentNodes = getFolder(data.root, segments);

  if (!currentNodes) {
    return <p>Folder not found</p>;
  }

  return (
    <main>
      <Breadcrumbs segments={segments} />
      <FileTree
        nodes={currentNodes}
        parentPath={segments}
      />
    </main>
  );
}

export default App;
