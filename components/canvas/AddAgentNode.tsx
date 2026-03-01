"use client"

import { Handle, Position } from "reactflow"

export default function AddAgentNode({ id, data }: any) {

  return (
    <div
      onClick={(e) => {
        e.stopPropagation()
        data.addChild(id)
      }}
      className="px-4 py-3 bg-gray-50 border border-dashed rounded-lg text-xs cursor-pointer hover:bg-gray-100 text-gray-600"
    >
      + Add Agent

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}