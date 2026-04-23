export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-sm">
                P2P
              </div>
              <h3 className="font-bold">Procure-to-Pay</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              A comprehensive guide to SAP Materials Management and procurement processes.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#process" className="text-slate-400 hover:text-white transition">
                  Process Flow
                </a>
              </li>
              <li>
                <a href="#steps" className="text-slate-400 hover:text-white transition">
                  Key Steps
                </a>
              </li>
              <li>
                <a href="#features" className="text-slate-400 hover:text-white transition">
                  Features
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Project Info</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>By: Shubhra Mishra</li>
              <li>Roll: 2305163</li>
              <li>Batch: 2023-27</li>
              <li>Institution: KIIT</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Tech Stack</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>React + Next.js</li>
              <li>Tailwind CSS</li>
              <li>TypeScript</li>
              <li>Frontend Only</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 text-center text-slate-400 text-sm">
          <p>
            Procure-to-Pay (P2P) Cycle in SAP MM | Capstone Project | April 2026
          </p>
          <p className="mt-2">
            A streamlined solution for modern procurement operations
          </p>
        </div>
      </div>
    </footer>
  )
}
