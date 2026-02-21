import { Edge, MarkerType, Node } from "reactflow";
import { SitemapNode } from "@/types/sitemap";

const HORIZONTAL_GAP = 220;
const VERTICAL_GAP = 120;

export function sitemapToFlow(root: SitemapNode): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  function walk(node: SitemapNode, depth: number, index: number, parentId?: string) {
    nodes.push({
      id: node.id,
      position: { x: index * HORIZONTAL_GAP, y: depth * VERTICAL_GAP },
      data: { label: node.title },
      type: "default",
    });

    if (parentId) {
      edges.push({
        id: `${parentId}-${node.id}`,
        source: parentId,
        target: node.id,
        markerEnd: { type: MarkerType.ArrowClosed },
      });
    }

    node.children.forEach((child, childIndex) => walk(child, depth + 1, index + childIndex, node.id));
  }

  walk(root, 0, 0);
  return { nodes, edges };
}

export function renameNode(root: SitemapNode, id: string, title: string): SitemapNode {
  if (root.id === id) return { ...root, title };
  return { ...root, children: root.children.map((child) => renameNode(child, id, title)) };
}

export function addChildNode(root: SitemapNode, parentId: string): SitemapNode {
  if (root.id === parentId) {
    const childCount = root.children.length + 1;
    return {
      ...root,
      children: [
        ...root.children,
        { id: `${parentId}-${childCount}-${Date.now()}`, title: `New Page ${childCount}`, children: [] },
      ],
    };
  }

  return { ...root, children: root.children.map((child) => addChildNode(child, parentId)) };
}

export function deleteNode(root: SitemapNode, targetId: string): SitemapNode {
  return {
    ...root,
    children: root.children
      .filter((child) => child.id !== targetId)
      .map((child) => deleteNode(child, targetId)),
  };
}
