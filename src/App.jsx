import { useEffect, useState } from 'react';
import { FileTree } from './components/FileTree/FileTree.jsx';


function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function loadData() {
      const res = await fetch('/data/fs.json');
      const resData = await res.json();

      setData(resData);
    }

    loadData();
  }, []);

  return (
    <section>
      {data ? <FileTree nodes={data.root} /> : <p>Loading...</p>}
    </section>
  );
}

export default App;
