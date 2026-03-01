import { create } from "zustand"

type Panel = {
  x: number
  y: number
  width: number
  height: number
  app: string | null
  nodeName?: string
}

type PanelStoreState = {
  panels: Record<string, Panel>
  activeNode: string | null
  openPanel: (nodeId: string) => void
  closePanel: () => void
  updatePanel: (nodeId: string, data: Partial<Panel>) => void
}

const defaultPanel = (): Panel => ({
  x: window.innerWidth - 460,
  y: 40,
  width: 380,
  height: 520,
  app: null,
})

export const usePanelStore = create<PanelStoreState>((set) => ({
  panels: {},
  activeNode: null,

  openPanel: (nodeId: string, nodeName?: string) =>
    set((s) => ({
      activeNode: nodeId,
       panels: {
      ...s.panels,
      [nodeId]: s.panels[nodeId] || {
        ...defaultPanel(),
        nodeName
      }
    }
    })),

  closePanel: () =>
    set(() => ({
      activeNode: null
    })),

  updatePanel: (nodeId: string, data: Partial<Panel>) =>
    set((s) => ({
      panels: {
        ...s.panels,
        [nodeId]: { ...s.panels[nodeId], ...data }
      }
    }))
}))
