"use client"

import { Handle, Position } from "reactflow"
import { useState } from "react"
import { IoMdAdd } from "react-icons/io"
import { RxCross2 } from "react-icons/rx"

export default function AgentNode({ id, data }: any) {

  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(data.label)

  function save() {
    data.renameNode(id, value)
    setEditing(false)
  }

  return (
    <div className="relative group py-1.5 px-2 flex items-center justify-center bg-white border rounded-md shadow text-sm text-center min-w-30">

      {/* delete */}
      <button
        onClick={(e)=>{
          e.stopPropagation()
          data.deleteNode(id)
        }}
        className="absolute -top-2 right-0 w-4 h-4 flex items-center justify-center translate-x-1/2 
                   text-xs rounded-full  bg-white border shadow 
                  text-red-600 hover:bg-red-50
                  opacity-100 group-hover:opacity-100 transition cursor-pointer"
      >
        <RxCross2 className="text-xs" />
      </button>

      {/* rename */}
      {editing ? (
        <input
          value={value}
          onChange={(e)=>setValue(e.target.value)}
          onBlur={save}
          onKeyDown={(e)=> e.key === "Enter" && save()}
          className="border px-2 bg-slate-200 text-sm w-full rounded"
          autoFocus
        />
      ) : (
        <div
           onDoubleClick={(e)=>{
            e.stopPropagation()
            setEditing(true)
          }}
          className="font-medium text-gray-700 cursor-pointer"
        >
          {value}
        </div>
      )}

      {/* add */}
      <button
        onClick={(e)=>{
          e.stopPropagation()
          data.addChild(id)
        }}  
        className="absolute -top-2 left-0 -translate-x-1/2 
                  w-4 h-4 flex items-center justify-center 
                  bg-white border rounded-full shadow 
                  text-blue-600 hover:bg-blue-50  cursor-pointer"
      >
        <IoMdAdd className="text-xs"/>
      </button>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />

    </div>
  )
}