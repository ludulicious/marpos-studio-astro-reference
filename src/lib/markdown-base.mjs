import { withBase } from './base-path.mjs';

// Add the deployment base to rendered local links and URLs.
export default function markdownBase({ base = '/' } = {}) {
  return function transform(tree) {
    function visit(node) {
      if (node.type === 'element' && node.properties) {
        for (const key of ['href', 'src']) {
          if (typeof node.properties[key] === 'string') {
            node.properties[key] = withBase(node.properties[key], base);
          }
        }
      }
      for (const child of node.children ?? []) visit(child);
    }
    visit(tree);
  };
}
