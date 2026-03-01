"use client"

import { Rnd } from "react-rnd"
import { useState } from "react"
import { RxCross2 } from "react-icons/rx"
import { IoChatbubble } from "react-icons/io5"

export default function CopilotBar() {

  const [open, setOpen] = useState(true)

  if (!open) {
    return (
      <div
        onClick={() => setOpen(true)}
        className="fixed top-4 left-4 z-50 cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center shadow-lg hover:scale-105 transition">
          <IoChatbubble className="text-lg"/>
        </div>
      </div>
    )
  }

  return (
    <Rnd
      default={{
        x: 20,
        y: 20,
        width: 450,
        height: 200
      }}
      minWidth={360}
      minHeight={120}
      bounds="window"
      dragHandleClassName="drag-handle"
      className="z-40"
    >
      <div className="h-full bg-white border rounded-xl shadow-lg p-4 flex flex-col gap-2">

        {/* Header */}
        <div className="flex items-center justify-between drag-handle cursor-move">

          <div className="flex items-center gap-2 text-base font-semibold">
            Copilot
            <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">
              AI beta
            </span>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="text-gray-600 cursor-pointer hover:bg-slate-200 rounded-full p-1 transition hover:text-black text-lg"
          >
            <RxCross2 />
          </button>

        </div>

        {/* Input */}
        <textarea
          placeholder="Describe your workflow"
          className="border rounded-md p-2 text-sm h-full resize-none"
        />

        {/* Footer */}
        <div className="flex items-center justify-between text-sm">

          <div className="flex gap-2">
            {/* <button className="px-2 py-1 border rounded">
              +
            </button> */}

            <button className="px-2 py-1 bg-indigo-100 text-indigo-600 rounded">
              Auto
            </button>
{/* 
            <button className="px-2 py-1 border rounded">
              Ask
            </button> */}
          </div>

          <button className="px-3 py-1 bg-gray-100 rounded cursor-pointer">
            Start building ↑
          </button>

        </div>

      </div>
    </Rnd>
  )
}