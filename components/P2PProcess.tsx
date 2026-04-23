export default function P2PProcess() {
  const steps = [
    { title: 'Vendor', icon: '🏢' },
    { title: 'Purchase\nRequisition', icon: '📋' },
    { title: 'Purchase\nOrder', icon: '📄' },
    { title: 'Goods\nReceipt', icon: '📦' },
    { title: 'Invoice', icon: '🧾' },
    { title: 'Payment', icon: '💳' },
  ]

  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">P2P Process Flow</h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          The Procure-to-Pay cycle is an end-to-end procurement process that ensures efficient material management and vendor payment processing.
        </p>

        {/* Mobile View - Vertical Flow */}
        <div className="md:hidden space-y-4 max-w-sm mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-4xl mb-3 shadow-lg">
                {step.icon}
              </div>
              <p className="font-semibold text-slate-900 text-center whitespace-pre-line text-sm">
                {step.title}
              </p>
              {index < steps.length - 1 && (
                <div className="w-1 h-8 bg-blue-300 mt-3"></div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop View - Horizontal Flow */}
        <div className="hidden md:flex items-center justify-between gap-2 overflow-x-auto pb-4">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center flex-1 min-w-max">
              <div className="flex flex-col items-center flex-1">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-5xl mb-4 shadow-lg">
                  {step.icon}
                </div>
                <p className="font-semibold text-slate-900 text-center whitespace-pre-line">
                  {step.title}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-blue-600 mx-2 flex-shrink-0"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
