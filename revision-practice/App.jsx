import { useState, useEffect } from "react"

// ─────────────── Custom Hook ───────────────
function useCurrencyInfo(currency) {
  const [data, setData] = useState({})

  useEffect(() => {
    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
      .then((res) => res.json())
      .then((res) => setData(res[currency]))
  }, [currency])

  return data
}

function App() {
  // ─────────────── App Logic ───────────────
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("pkr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const convert = () => {
    setConvertedAmount((amount * currencyInfo[to]).toFixed(2))
  }

  const swap = () => {
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="w-full max-w-md bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl shadow-2xl p-8">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">💱 Currency Converter</h1>

        {/* FROM */}
        <div className="bg-slate-900/60 border border-slate-700 rounded-xl p-4 mb-2">
          <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">From</p>
          <div className="flex gap-3">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              placeholder="Amount"
              className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white outline-none focus:border-cyan-400"
            />
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-cyan-300 outline-none focus:border-cyan-400 cursor-pointer uppercase"
            >
              {options.map((cur) => (
                <option key={cur} value={cur}>{cur}</option>
              ))}
            </select>
          </div>
        </div>

        {/* SWAP */}
        <div className="flex justify-center my-2">
          <button
            onClick={swap}
            className="px-4 py-1.5 rounded-full bg-slate-700 hover:bg-cyan-500 hover:text-slate-900 text-slate-200 text-sm font-semibold transition active:scale-95"
          >
            ⇅ Swap
          </button>
        </div>

        {/* TO */}
        <div className="bg-slate-900/60 border border-slate-700 rounded-xl p-4 mb-6">
          <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">To</p>
          <div className="flex gap-3">
            <input
              type="number"
              value={convertedAmount}
              readOnly
              placeholder="Result"
              className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-cyan-300 font-semibold outline-none"
            />
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-cyan-300 outline-none focus:border-cyan-400 cursor-pointer uppercase"
            >
              {options.map((cur) => (
                <option key={cur} value={cur}>{cur}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={convert}
          className="w-full py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold transition active:scale-95"
        >
          Convert {from?.toUpperCase()} → {to?.toUpperCase()}
        </button>
      </div>
    </div>
  )
}

export default App
