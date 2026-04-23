export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">P2P</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Procure-to-Pay</h1>
            <p className="text-xs text-slate-600">SAP Materials Management</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#process" className="text-slate-600 hover:text-blue-600 font-medium transition">
            Process
          </a>
          <a href="#steps" className="text-slate-600 hover:text-blue-600 font-medium transition">
            Steps
          </a>
          <a href="#features" className="text-slate-600 hover:text-blue-600 font-medium transition">
            Features
          </a>
        </nav>
      </div>
    </header>
  )
}
