import { create } from "zustand"

export const useWorkflowStore = create((set) => ({
  nodes: [
    {
      id: "1",
      type: "agent",
      position: { x: 250, y: 100 },
      data: { label: "Trigger" }
    }
  ],
  edges: [],
  selectedNode: null,

  setSelectedNode: (node) =>
    set(() => ({ selectedNode: node })),

  addNode: (parentId) =>
    set((state) => {

      const newId = Date.now().toString()

      const parent = state.nodes.find(n => n.id === parentId)

      const newNode = {
        id: newId,
        type: "agent",
        position: {
          x: parent.position.x,
          y: parent.position.y + 120
        },
        data: { label: "Agent" }
      }

      const newEdge = {
        id: parentId + "-" + newId,
        source: parentId,
        target: newId
      }

      return {
        nodes: [...state.nodes, newNode],
        edges: [...state.edges, newEdge]
      }
    })
}))