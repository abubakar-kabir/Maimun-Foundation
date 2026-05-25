
export default function Story(){
    return(
        <div>
      <section className="py-40 md:py-52 px-6 bg-[#F0FDFA] justify">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#0D9488] uppercase tracking-widest text-sm font-semibold mb-4">
              Our Story
            </p>
            <h2 className="text-gray-900 text-3xl md:text-4xl font-bold mb-4">
              How We Started
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/images/children.jpg"
                alt="MHF Community Work"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <p className="text-gray-500 leading-relaxed mb-6">
                Maimun Health Care Foundation was established in 2024 by Dr. Maimuna Sani Stores with a simple but powerful belief — that everyone deserves access to proper skin care regardless of their financial situation.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                What started as a small community initiative has grown into a foundation that conducts regular outreach across Kaduna State, distributing free care packages and providing free consultations to hundreds of people.
              </p>
              <p className="text-gray-500 leading-relaxed">
                We collaborate with SSBC Skin Care Clinic and dedicated volunteers to bring healthcare directly to those who need it most.
              </p>
            </div>
          </div>
        </div>
      </section> 
        </div>
    )
}