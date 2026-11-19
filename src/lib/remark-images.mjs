import { relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDirectory = fileURLToPath(new URL('../../', import.meta.url));
const assetDirectory = resolve(projectDirectory, 'src/assets');

// Let Astro process Studio's source paths as local Markdown/MDX imports.
export default function remarkImages() {
  return (tree, file) => {
    const imageDefinitions = new Set();
    function collect(node) {
      if (node.type === 'imageReference') imageDefinitions.add(node.identifier);
      node.children?.forEach(collect);
    }
    collect(tree);
    function visit(node) {
      if ((node.type === 'image' || (node.type === 'definition' && imageDefinitions.has(node.identifier))) && node.url?.startsWith('/src/assets/')) {
        const path = resolve(projectDirectory, `.${decodeURI(node.url)}`);
        if (!path.startsWith(`${assetDirectory}${sep}`)) throw new Error(`Invalid image path: ${node.url}`);
        const relativePath = relative(resolve(file.dirname), path).split(sep).join('/');
        node.url = relativePath.startsWith('.') ? relativePath : `./${relativePath}`;
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}
