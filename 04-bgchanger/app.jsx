import { useState } from "react"

function App() {
  const [color,setColor]=useState("skyblue")
  // yahan apna bg changer banao:
  // 1. useState se color store karo
  // 2. buttons banao (red, green, blue...)
  // 3. onClick pe setColor call karo
  // 4. parent div ke style/class me wo color lagao
  return (
    <div className="flex flex-col justify-center items-center h-screen transition-colors duration-500" style={{ backgroundColor: color }}
    >
      <h1 className="text-4xl font-bold text-white drop-shadow m-6">bg changer</h1>
      <div className="flex flex-wrap gap-4 justify-center bg-white/20 backdrop-blur px-6 py-4 rounded-2xl shadow-lg">
      <button className="text-xl font-semibold text-white bg-red-500 rounded-lg px-5 py-2 cursor-pointer shadow-md hover:scale-105 active:scale-95 transition"
      onClick={()=>setColor("red")}
      >Red</button>
      <button className="text-xl font-semibold text-white bg-purple-600 rounded-lg px-5 py-2 cursor-pointer shadow-md hover:scale-105 active:scale-95 transition"
      onClick={()=>setColor("purple")}
      
      >Purple</button>
      <button className="text-xl font-semibold text-white bg-green-500 rounded-lg px-5 py-2 cursor-pointer shadow-md hover:scale-105 active:scale-95 transition"
      onClick={()=>setColor("green")}
      
      >Green</button>
      </div>
    </div>
  )
}

export default App
