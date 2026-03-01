"use client"

import { Rnd } from "react-rnd"
import { usePanelStore } from "@/store/panelStore"
import { useState } from "react"
import { IoHomeSharp } from "react-icons/io5"
import { RiApps2AiFill } from "react-icons/ri"
import { BsRobot } from "react-icons/bs"
import { TiFlowSwitch } from "react-icons/ti"
import { FaHandsHelping, FaProductHunt } from "react-icons/fa"
import { FaGear } from "react-icons/fa6"
import { RxCross2 } from "react-icons/rx"

const apps = [
  "Google Sheets",
  "Gmail",
  "Slack",
  "Google Calendar",
  "Google Drive",
  "Notion",
  "Google Forms",
  "Facebook Lead Ads",
  "Mailchimp",
  "Stripe",
  "Microsoft Outlook",
]

const sidebar = [
  {name:"Home", icon:<IoHomeSharp />},
 {name:"Apps", icon:<RiApps2AiFill />},
 {name:"AI", icon: <BsRobot />},
 {name:"Flow controls", icon:<TiFlowSwitch />},
 {name:"Utilities", icon:<FaHandsHelping />},
 {name:"Products", icon: <FaProductHunt />},
 {name:"Custom", icon:<FaGear />}
]

export default function AppsPanel() {

  const { activeNode, panels, closePanel, updatePanel } = usePanelStore()
  const [activeTab, setActiveTab] = useState("Apps")
  const [searchInput, setSearchInput] = useState<string>("");
  const [filteredApps, setFilteredApps] = useState(apps);

  if (!activeNode) return null

  const panel = panels[activeNode]

  const searchApps = (query: string) => {
    setSearchInput(query)

  if (!query) {
    setFilteredApps(apps)
    return
  }

  const res = apps.filter((app) =>
    app.toLowerCase().includes(query.toLowerCase())
  )

  setFilteredApps(res)
  }

  return (
    <Rnd
      size={{ width: panel.width, height: panel.height }}
      position={{ x: panel.x, y: panel.y }}
      minWidth={440}
      minHeight={420}
      bounds="window"
      dragHandleClassName="drag-handle"
      onDragStop={(e, d) =>
        updatePanel(activeNode, { x: d.x, y: d.y })
      }
      onResizeStop={(e, dir, ref, delta, pos) =>
        updatePanel(activeNode, {
          width: ref.offsetWidth,
          height: ref.offsetHeight,
          ...pos
        })
      }
      className="z-50"
    >

      <div className="h-full bg-white border rounded-xl shadow-xl flex flex-col overflow-hidden">

        {/* Header */}
        <div className="drag-handle flex items-center justify-between px-4 py-2 border-b bg-gray-50">
          <span className="font-semibold text-gray-500">{activeTab}</span>
          <span className="font-semibold">{panel.nodeName}</span>

          <button
            onClick={closePanel}
            className="text-gray-600 cursor-pointer hover:bg-slate-200 rounded-full p-1 transition hover:text-black text-lg"
          >
            <RxCross2 />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">

          {/* Sidebar */}
          <div className="min-w-32 border-r bg-gray-50">

            {sidebar.map((item) => (
              <div
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`px-4 py-2 text-sm cursor-pointer flex items-center gap-2
                ${activeTab === item.name ? "bg-slate-200 font-medium" : "hover:bg-gray-100"}`}
              >
                <span>{item.icon}</span>
                {item.name}
              </div>
            ))}

          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col">

            {activeTab === "Apps" && (
              <>
                {/* Search */}
                <div className="p-3 border-b">
                  <input
                    placeholder="Search 7000+ apps and tools..."
                    className="w-full border rounded-md px-3 py-2 text-sm"
                    value={searchInput}
                    onChange={(e) => {
                      searchApps(e.target.value)
                    }}
                  />
                </div>

                {/* Apps list */}
                <div className="flex-1 overflow-y-auto p-3 space-y-1">
                  {filteredApps.length === 0 && (
                    <div className="text-sm text-gray-400 p-4">
                      No apps found
                    </div>
                  )}

                  {filteredApps.map((app) => (
                    <div
                      key={app}
                      onClick={() =>
                        updatePanel(activeNode, { app })
                      }
                      className="px-3 py-2 rounded-md hover:bg-gray-100 cursor-pointer flex justify-between"
                    >
                      
                      {app}

                      {panel.app === app && (
                        <span className="text-green-600">✓</span>
                      )}
                    </div>
                  ))}

                </div>
              </>
            )}

            {activeTab === "AI" && (
              <div className="flex flex-col h-full">

                <div className="p-3 border-b">
                  <div className="font-medium">AI Assistant</div>
                  <div className="text-xs text-gray-500">
                    Ask AI to configure your workflow
                  </div>
                </div>

                <div className="flex-1 p-3 overflow-auto text-sm text-gray-600">
                  Example prompts:
                  <ul className="mt-2 list-disc ml-5 space-y-1">
                    <li>Send Gmail when new lead arrives</li>
                    <li>Save form data to Google Sheets</li>
                    <li>Notify Slack on new order</li>
                  </ul>
                </div>

                <div className="p-3 border-t">
                  <textarea
                    placeholder="Ask AI to build workflow..."
                    className="w-full border rounded-md px-3 py-2 text-sm"
                  />
                </div>

              </div>
            )}

            {activeTab !== "Apps" && activeTab !== "AI" && (
              <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                {activeTab} — Coming Soon
              </div>
            )}

          </div>

        </div>

      </div>

    </Rnd>
  )
}