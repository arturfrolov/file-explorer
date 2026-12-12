import { useEffect, useState } from 'react';
import { FileTree } from './components/FileTree/FileTree.jsx';


function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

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


  return (
    <main>
      {data ? <FileTree nodes={data.root} /> : <p>Loading...</p>}
    </main>
  );
}

export default App;
