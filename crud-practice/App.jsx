import { useState } from "react"

function App() {
 const [items,setitems]=useState([])
 const [text,settext]=useState("")
 const additem=(e)=>{
  e.preventDefault()
  if (text==="") {
    return
  }
  setitems((prev)=>[{id:Date.now(),text,done:false},...prev])
  settext("")
 }
 const toggleItem=(id)=>{
  setitems((prev)=>prev.map((item)=>(item.id===id?{...item,done:!item.done}:item)))
 }
 const updateItem=(id,newText)=>{
  setitems((prev)=>prev.map((item)=>item.id===id?{...item,text:newText}:item))
 }
 
const deleteItem=(id)=>{
  setitems((prev)=>prev.filter((item)=>item.id!==id))
}
return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
     <div className="w-full max-w-md bg-slate-800/60 backdrop-blur rounded-2xl shadow-2xl p-6 border border-slate-700">
      <h1 className="text-2xl font-bold text-white mb-5 text-center">CRUD Practice</h1>

      <form onSubmit={additem} className="flex gap-2 mb-5">
       <input
        type="text"
        placeholder="Add a todo..."
        value={text}
        onChange={(e)=>settext(e.target.value)}
        className="flex-1 px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-500"
       />
       <button className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition">
        Add
       </button>
      </form>

      <ul className="space-y-2">
       {items.map((item) => (
         <li
           key={item.id}
           className={`flex items-center gap-3 px-3 py-2 rounded-lg border transition ${
             item.done
               ? "bg-emerald-900/30 border-emerald-700"
               : "bg-slate-700/50 border-slate-600"
           }`}
         >
           <input
             type="checkbox"
             checked={item.done}
             onChange={() => toggleItem(item.id)}
             className="w-5 h-5 accent-indigo-500 cursor-pointer shrink-0"
           />
           <span
             className={`flex-1 text-white ${
               item.done ? "line-through text-slate-400" : ""
             }`}
           >
             {item.text}
           </span>
           <button
             onClick={() => {
               const t = prompt("New text:", item.text)
               if (t) updateItem(item.id, t)
             }}
             className="px-2 py-1 text-xs rounded-md bg-slate-600 hover:bg-slate-500 text-white transition shrink-0"
           >
             edit
           </button>
           <button
             onClick={() => deleteItem(item.id)}
             className="px-2 py-1 text-xs rounded-md bg-red-600/80 hover:bg-red-500 text-white transition shrink-0"
           >
             ✕
           </button>
         </li>
       ))}
      </ul>
     </div>
    </div>
  )
}

export default App
