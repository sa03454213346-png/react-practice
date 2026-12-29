// ============================================================
//   REACT REVISION  —  Active Recall   (Challenge 5 / 10)
//   Custom Hook + fetch   (Currency Converter)
// ============================================================
//
//   UI + styling Claude ne ready kar di. TERA kaam = LOGIC.
//
//   A) CUSTOM HOOK:  useCurrencyInfo(currency)   [App ke UPAR, isi file me]
//      - useState se "data" rakho (shuru me {})
//      - useEffect me URL fetch karo → .json() → rates store karo
//        deps: [currency]
//      - rates RETURN karo
//
//      API URL:
//      https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json
//
//      Response shape:  { date, usd: { pkr: 278, eur: 0.9, ... } }
//      → yaani  res[currency]  = rates object (keys = currency codes)
//
//   B) APP LOGIC:
//      - state:  amount(0), from("usd"), to("pkr"), convertedAmount(0)
//      - const currencyInfo = useCurrencyInfo(from)
//      - const options = Object.keys(currencyInfo)
//      - convert():  amount ko currencyInfo[to] se multiply → setConvertedAmount
//      - swap():     from<->to  aur  amount<->convertedAmount
//
//   UI in EXACT naamon ko use karti — wahi naam rakhna:
//     amount, setAmount, from, setFrom, to, setTo,
//     convertedAmount, options, convert, swap
//
//   NOTE: logic likhne tak page error / khaali dropdowns dikhega. Normal.
// ============================================================

import { useState, useEffect } from "react"

// ─────────────── TERA CUSTOM HOOK YAHAN ───────────────
// function useCurrencyInfo(currency) { ... }



function App() {
  // ─────────────── TERI APP LOGIC YAHAN ───────────────




  // ──────────────────────────────────────────────────────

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
