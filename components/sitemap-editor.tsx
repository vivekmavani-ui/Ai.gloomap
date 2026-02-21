"use client";

import { useMemo, useState } from "react";
import ReactFlow, { Background, Controls, MiniMap } from "reactflow";
import "reactflow/dist/style.css";
import { SitemapNode } from "@/types/sitemap";
import { addChildNode, deleteNode, renameNode, sitemapToFlow } from "@/lib/sitemap";

interface Props {
  sitemap: SitemapNode;
  onChange: (next: SitemapNode) => void;
}

export function SitemapEditor({ sitemap, onChange }: Props) {
  const [selectedId, setSelectedId] = useState<string>(sitemap.id);
  const selectedNode = findNodeById(sitemap, selectedId);

  const { nodes, edges } = useMemo(() => sitemapToFlow(sitemap), [sitemap]);

  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-9 h-[600px] rounded-xl bg-white shadow">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          onNodeClick={(_, node) => setSelectedId(node.id)}
          proOptions={{ hideAttribution: true }}
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>

      <aside className="col-span-3 space-y-3 rounded-xl bg-white p-4 shadow">
        <h3 className="text-lg font-semibold">Edit Node</h3>
        {selectedNode ? (
          <>
            <label className="block text-sm font-medium text-slate-700">
              Node Name
              <input
                className="mt-1 w-full rounded-lg border border-slate-300 p-2"
                value={selectedNode.title}
                onChange={(event) => onChange(renameNode(sitemap, selectedNode.id, event.target.value))}
              />
            </label>

            <button
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-100"
              onClick={() => onChange(addChildNode(sitemap, selectedNode.id))}
            >
              Add Child Page
            </button>

            <button
              className="w-full rounded-lg bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700 disabled:bg-red-300"
              disabled={selectedNode.id === sitemap.id}
              onClick={() => onChange(deleteNode(sitemap, selectedNode.id))}
            >
              Delete Node
            </button>
          </>
        ) : (
          <p className="text-sm text-slate-500">Select a node to edit.</p>
        )}
      </aside>
    </div>
  );
}

function findNodeById(root: SitemapNode, targetId: string): SitemapNode | null {
  if (root.id === targetId) return root;
  for (const child of root.children) {
    const match = findNodeById(child, targetId);
    if (match) return match;
  }
  return null;
}
