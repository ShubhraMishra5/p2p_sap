export default function Features() {
  const features = [
    {
      icon: '🔄',
      title: 'End-to-End Lifecycle',
      description: 'Complete procurement process from requirement identification to final payment',
    },
    {
      icon: '👁️',
      title: 'Transparency & Tracking',
      description: 'Improved visibility into all procurement activities and vendor interactions',
    },
    {
      icon: '🔗',
      title: 'Financial Integration',
      description: 'Seamless integration with SAP FI for automated payment processing',
    },
    {
      icon: '✓',
      title: 'Error Reduction',
      description: 'Significant reduction in manual errors through automated workflows',
    },
    {
      icon: '📊',
      title: 'Standardized Process',
      description: 'Consistent procurement practices across the entire organization',
    },
    {
      icon: '⚡',
      title: 'Operational Efficiency',
      description: 'Faster procurement cycles and improved cost control',
    },
  ]

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900">Key Benefits</h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          The P2P cycle provides significant advantages for modern procurement operations
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition">{feature.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
