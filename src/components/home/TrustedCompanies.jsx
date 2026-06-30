const companies = [
  "Microsoft",
  "Google",
  "Amazon",
  "TCS",
  "Infosys",
  "Accenture",
  "Meta",
  "Apple",
  "Netflix",
  "Adobe",
  "Oracle",
  "IBM",
  "Salesforce",
  "Capgemini",
  "Wipro",
  "Cognizant",
  "Deloitte",
  "Pwc",
]

const TrustedCompanies = () => {
  return (
    <section className="bg-slate-950 py-30 overflow-hidden">
      <div className=" max-w-7xl mx-auto">
        <h2 className="text-center text-3xl font-bold text-white mb-10">Trusted By Students Working At</h2>
        <div className="relative overflow-hidden">
          {/* left fade  */}
          <div className="absolute top-0 left-0 z-10 h-full w-28 bg-linear-to-r from-slate-950 to-transparent"></div>
          {/* right fade  */}
          <div className="absolute top-0 right-0 z-10 h-full w-28 bg-linear-to-l from-slate-950 to-transparent"></div>
          <div className="flex marquee whitespace-nowrap">
            {[...companies,...companies].map((company,index) => {
              return (
                <div
                  key={index}
                  className="mx-4 my-4 flex items-center justify-center px-8 py-4 rounded-xl border border-white/5 bg-white/10 text-slate-200 font-semibold backdrop-blur-md transition-all duration-300 hover:bg-indigo-500/20 hover:border-indigo-500 hover:-translate-y-1 hover:text-white"
                >
                  {company}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustedCompanies

