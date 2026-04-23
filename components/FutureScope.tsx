export default function FutureScope() {
  const improvements = [
    {
      title: 'SAP FI Integration',
      description: 'Automated payment processing through financial integration',
    },
    {
      title: 'Real SAP Implementation',
      description: 'Deploy the system using actual SAP environment and modules',
    },
    {
      title: 'Approval Automation',
      description: 'Intelligent workflow automation for faster approvals',
    },
    {
      title: 'Analytics & Optimization',
      description: 'Data-driven insights for procurement optimization and cost savings',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-slate-50 to-cyan-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">Future Scope & Improvements</h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          Explore potential enhancements and advanced features for the P2P system
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {improvements.map((improvement, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-xl border-2 border-blue-100 hover:border-blue-400 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-xl font-bold mb-4">
                {index + 1}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{improvement.title}</h3>
              <p className="text-slate-600 leading-relaxed">{improvement.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-white rounded-xl border-2 border-blue-200">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Problem Statement & Solution</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-red-600 mb-3 flex items-center gap-2">
                <span className="text-lg">⚠️</span> Challenges Without P2P
              </h4>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Delays in procurement processes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Lack of transparency in operations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Data inconsistencies</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Errors in vendor payments</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-green-600 mb-3 flex items-center gap-2">
                <span className="text-lg">✓</span> P2P Cycle Benefits
              </h4>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Streamlined procurement workflow</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Complete visibility and tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Consistent data integrity</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Accurate and timely payments</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
