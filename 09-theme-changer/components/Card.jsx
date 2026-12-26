function Card() {
    return (
        <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/40">
            {/* Image banner */}
            <div className="flex h-44 items-center justify-center bg-gradient-to-br from-emerald-400 to-teal-600">
                <svg className="h-20 w-20 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <rect x="7" y="6" width="10" height="12" rx="3" />
                    <path d="M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6M9 18v1.5A1.5 1.5 0 0 0 10.5 21h3a1.5 1.5 0 0 0 1.5-1.5V18" />
                    <path d="M12 9.5V12l1.5 1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>

            <div className="p-5">
                <h3 className="text-lg font-semibold text-slate-900 transition-colors dark:text-white">
                    Apple Watch Series 9
                </h3>
                <p className="mt-1 text-sm text-slate-500 transition-colors dark:text-slate-400">
                    GPS, Aluminium Case, Starlight Sport Band
                </p>

                {/* Rating */}
                <div className="mt-3 flex items-center gap-1">
                    {[1, 2, 3, 4].map((s) => (
                        <svg key={s} className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 0 0-.364 1.118l1.287 3.96c.3.922-.755 1.688-1.54 1.118l-3.366-2.446a1 1 0 0 0-1.175 0l-3.366 2.446c-.784.57-1.838-.196-1.539-1.118l1.286-3.96a1 1 0 0 0-.363-1.118L2.98 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.96Z" />
                        </svg>
                    ))}
                    <svg className="h-4 w-4 text-slate-300 dark:text-slate-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 0 0-.364 1.118l1.287 3.96c.3.922-.755 1.688-1.54 1.118l-3.366-2.446a1 1 0 0 0-1.175 0l-3.366 2.446c-.784.57-1.838-.196-1.539-1.118l1.286-3.96a1 1 0 0 0-.363-1.118L2.98 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.96Z" />
                    </svg>
                    <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 transition-colors dark:bg-slate-700 dark:text-slate-300">
                        4.0
                    </span>
                </div>

                {/* Price + action */}
                <div className="mt-5 flex items-center justify-between">
                    <span className="text-2xl font-bold text-slate-900 transition-colors dark:text-white">$399</span>
                    <button className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 active:scale-[0.98]">
                        Add to cart
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Card
