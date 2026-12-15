export default function getFolder(nodes, segments) {
  let currentNodes = nodes;

  for (const segment of segments) {
    const node = currentNodes[segment];
    if (!node || node.type !== 'folder') return null;

    currentNodes = node.children;
  }

  return currentNodes;
}
