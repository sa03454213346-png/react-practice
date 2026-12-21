import { useEffect, useRef, useState, useCallback } from "react"

function App() {
  // Layer 1: yahan state + passwordGenerator function likho (functionality step)
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password,setPassword]=useState("")
  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str+="12345678"
    if(charAllowed) str+="!@#$%^&_"
    let pass=""
    for (let i = 1; i <= length; i++) {
  let index = Math.floor(Math.random() * str.length)
  pass += str.charAt(index)
}
setPassword(pass)
  }, [length, numberAllowed, charAllowed])
  useEffect(()=>{
    passwordGenerator()
  },[numberAllowed,charAllowed,length,passwordGenerator])
  function copyPassword() {
  passwordRef.current.select()                   
  navigator.clipboard.writeText(password)         
}
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-lg shadow-md p-5 flex flex-col gap-4">
        <h1 className="text-xl font-semibold text-center">Password Generator</h1>

        <div className="flex gap-2">
          <input
            type="text"
            value={password}
            ref={passwordRef}
            readOnly
            className="flex-1 rounded px-3 py-2 bg-slate-900 text-white outline-none"
          />
          <button
            onClick={copyPassword}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-medium"
          >
            copy
          </button>
        </div>

        <div className="flex items-center gap-2">
          <input type="range" id="length" className="cursor-pointer"
          value={length}
          onChange={(e) => setLength(e.target.value)}
          min={8}
          max={20}
          />
          <label htmlFor="length">length: {length}</label>
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" id="numberInput" className="cursor-pointer"
          checked={numberAllowed}
          onChange={(e) => setNumberAllowed(e.target.checked)}
          />
          <label htmlFor="numberInput" className="text-sm">Numbers</label>
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" id="characterInput" className="cursor-pointer"
            checked={charAllowed}
            onChange={(e) => setCharAllowed(e.target.checked)}
           />
          <label htmlFor="characterInput" className="text-sm">Characters</label>
        </div>
      </div>
    </div>
  )
}

export default App
