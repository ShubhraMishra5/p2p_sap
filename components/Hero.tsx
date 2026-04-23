export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
          SAP MM Module Guide
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
          Master the Procure-to-Pay Cycle
        </h1>
        <p className="text-lg sm:text-xl text-slate-700 mb-8 leading-relaxed">
          A comprehensive guide to streamlining procurement activities, reducing errors, and improving operational efficiency through SAP Materials Management.
        </p>
        <p className="text-slate-600 text-base mb-8">
          By Shubhra Mishra | KIIT 2023-27 Batch | April 2026
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#process"
            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Explore Process
          </a>
          <a
            href="#steps"
            className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Learn Steps
          </a>
        </div>
      </div>
    </section>
  )
}
