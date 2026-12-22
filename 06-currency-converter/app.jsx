import { useState, useEffect } from "react"
import useCurrencyInfo from "./useCurrencyInfo"

function App() {
  const [from, setfrom] = useState("usd")
  const [to, setto] = useState("pkr")
  const [amount, setamount] = useState("0")
  const [convertedAmount, setConvertedAmount] = useState(0)
  const [names, setNames] = useState({})
  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  useEffect(() => {
    fetch("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json")
      .then((res) => res.json())
      .then((res) => setNames(res))
  }, [])

  const convert = () => {
    setConvertedAmount((amount * currencyInfo[to]).toFixed(2))
  }

  const swap = () => {
    setfrom(to)
    setto(from)
    setamount(convertedAmount)
    setConvertedAmount(amount)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-neutral-100 p-4 font-mono">
      <div className="w-full max-w-md bg-neutral-900 rounded-2xl border border-neutral-800 p-6 flex flex-col gap-5">

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center w-7 h-7 rounded bg-lime-400 text-neutral-900 font-bold text-sm">$</span>
            <span className="text-sm font-semibold tracking-[0.2em] text-neutral-200">FX_CHECKER</span>
          </div>
          <span className="text-[10px] tracking-[0.2em] text-neutral-500">{options.length}+ CURRENCIES</span>
        </div>

        <p className="text-[11px] tracking-[0.25em] text-neutral-500">CHECK THE RATE</p>

        <div className="flex items-stretch gap-2">
          <div className="flex-1 min-w-0 bg-neutral-800/50 rounded-xl border border-neutral-700 p-3">
            <label className="text-[10px] tracking-[0.2em] text-neutral-500">SEND</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setamount(e.target.value)}
              className="w-full bg-transparent text-2xl font-bold text-neutral-100 outline-none mt-1"
            />
            <select
              value={from}
              onChange={(e) => setfrom(e.target.value)}
              className="mt-2 w-full bg-neutral-900 border border-neutral-700 rounded-lg px-2 py-1.5 text-xs text-lime-400 outline-none cursor-pointer"
            >
              {options.map((cur) => (
                <option key={cur} value={cur} className="bg-neutral-900">
                  {cur.toUpperCase()}{names[cur] ? ` — ${names[cur]}` : ""}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-[10px] text-neutral-500 truncate">{names[from] ?? ""}</p>
          </div>

          <button
            onClick={swap}
            aria-label="swap"
            className="self-center shrink-0 grid place-items-center w-9 h-9 rounded-full bg-neutral-800 border border-neutral-700 text-lime-400 text-lg hover:bg-neutral-700 transition-colors"
          >
            ⇄
          </button>

          <div className="flex-1 min-w-0 bg-neutral-800/50 rounded-xl border border-neutral-700 p-3">
            <label className="text-[10px] tracking-[0.2em] text-neutral-500">RECEIVE</label>
            <input
              type="number"
              value={convertedAmount}
              readOnly
              className="w-full bg-transparent text-2xl font-bold text-lime-400 outline-none mt-1"
            />
            <select
              value={to}
              onChange={(e) => setto(e.target.value)}
              className="mt-2 w-full bg-neutral-900 border border-neutral-700 rounded-lg px-2 py-1.5 text-xs text-lime-400 outline-none cursor-pointer"
            >
              {options.map((cur) => (
                <option key={cur} value={cur} className="bg-neutral-900">
                  {cur.toUpperCase()}{names[cur] ? ` — ${names[cur]}` : ""}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-[10px] text-neutral-500 truncate">{names[to] ?? ""}</p>
          </div>
        </div>

        <p className="text-[11px] tracking-wider text-neutral-500">
          1 {from.toUpperCase()} = <span className="text-lime-400">{currencyInfo[to]?.toFixed(4) ?? "…"}</span> {to.toUpperCase()}
        </p>

        <button
          onClick={convert}
          className="w-full bg-lime-400 hover:bg-lime-300 text-neutral-900 font-bold py-2.5 rounded-xl tracking-[0.2em] text-sm transition-colors"
        >
          CONVERT
        </button>
      </div>
    </div>
  )
}

export default App
