export default function Footer() {
  return (
    <footer className="relative py-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-slate-500 text-xs">
          © 2026 Umurzoq Topqonbayev. All rights reserved.
        </p>
        <p className="text-slate-600 text-xs flex items-center gap-1.5">
          Built with
          <svg className="w-3.5 h-3.5 text-pink-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          and Next.js
        </p>
      </div>
    </footer>
  )
}
