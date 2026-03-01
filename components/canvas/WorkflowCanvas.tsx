"use client"

import ReactFlow, {
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  type Edge,
  type Node
} from "reactflow"
import "reactflow/dist/style.css"

import { useRef, useState } from "react"
import AgentNode from "./AgentNode"
import AppsPanel from "../panel/AppsPanel"
import CopilotBar from "@/components/layout/CopilotBar"
import { usePanelStore } from "@/store/panelStore"

type AgentNodeData = {
  label: string
  addChild?: (parentId: string) => void
  deleteNode?: (nodeId: string) => void
  renameNode?: (nodeId: string, label: string) => void
}

const nodeTypes = { agent: AgentNode }

export default function WorkflowCanvas() {

  const [nodes, setNodes] = useState<Node<AgentNodeData>[]>([
    {
      id: "1",
      type: "agent",
      position: { x: 600, y: 200 },
      data: { label: "Kazk" }
    }
  ])

  const [edges, setEdges] = useState<Edge[]>([])
  const nextId = useRef(2)

  const openPanel = usePanelStore((s: any) => {
   return s.openPanel
  })

  function addChild(parentId: string) {
    const parent = nodes.find(n => n.id === parentId)
    if (!parent) return

    const children = edges.filter(e => e.source === parentId)

    const index = children.length
    const spacing = 180

    const id = `node-${nextId.current++}`

    const newNode: Node<AgentNodeData> = {
      id,
      type: "agent",
      position: {
        x: parent.position.x + (index * spacing) - spacing / 2,
        y: parent.position.y + 120
      },
      data: { label: `Agent ${nextId.current}` }
    }

    const newEdge: Edge = {
      id: `${parentId}-${id}`,
      source: parentId,
      target: id,
      type: "smoothstep"
    }

    setNodes((n) => [...n, newNode])
    setEdges((e) => [...e, newEdge])
  }

  function deleteNode(nodeId: string) {
    setNodes((prev) => prev.filter(n => n.id !== nodeId))
    setEdges((prev) =>
      prev.filter(e => e.source !== nodeId && e.target !== nodeId)
    )
  }

  function renameNode(nodeId: string, label: string) {
    setNodes((prev) =>
      prev.map(n =>
        n.id === nodeId
          ? { ...n, data: { ...n.data, label } }
          : n
      )
    )
  }

  return (
    <div className="h-screen w-full relative">
      <ReactFlow
        nodes={nodes.map(n => ({
          ...n,
          data: {
            ...n.data,
            addChild,
            deleteNode,
            renameNode
          }
        }))}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodeClick={(e,node)=> openPanel(node.id, node.data.label)}
        onNodesChange={(c)=>setNodes(n=>applyNodeChanges(c,n))}
        onEdgesChange={(c)=>setEdges(e=>applyEdgeChanges(c,e))}
        fitView
      >
        <Background gap={22} size={1}/>
      </ReactFlow>

      <AppsPanel/>
      <CopilotBar/>

    </div>
  )
}