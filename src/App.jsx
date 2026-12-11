import { useEffect, useState } from 'react';

function traverseTree(data, depth = 0) {

  Object.entries(data).forEach(([name, node]) => {
    console.log(`${'  '.repeat(depth)}${name}`, `${node.type}`);

    if (node.type === 'folder') {
      traverseTree(node.children, depth + 1);
    }
  });
}

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function loadData() {
      const res = await fetch('/data/fs.json');
      const resData = await res.json();

      traverseTree(resData.root);

      setData(resData);
    }

    loadData();


  }, []);

  return (
    <>
      <section id="center">

      </section>
    </>
  );
}

export default App;
