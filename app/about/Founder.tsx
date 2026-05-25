export default function Founder(){
    return(
        <div>
      <section className="py-32 md:py-40 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#0D9488] uppercase tracking-widest text-sm font-semibold mb-4">
              Our Founder
            </p>
            <h2 className="text-gray-900 text-3xl md:text-4xl font-bold">
              Meet Dr. Maimuna Sani Stores
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col items-center">
              {/* Placeholder for Dr. Maimuna's photo */}
              <div style={{backgroundColor: '#F0FDFA', border: '3px dashed #0D9488'}} className="w-64 h-64 rounded-full flex flex-col items-center justify-center">
                <span className="text-5xl mb-2">👩‍⚕️</span>
                <p style={{color: '#0D9488'}} className="text-sm font-semibold text-center px-4">
                  Photo Coming Soon
                </p>
              </div>
              <h3 className="text-gray-900 font-bold text-xl mt-4">Dr. Maimuna Sani Stores</h3>
              <p style={{color: '#0D9488'}} className="text-sm font-semibold">Founder & Director</p>
            </div>
            <div>
              <p className="text-gray-500 leading-relaxed mb-6">
                Dr. Maimuna Sani Stores is a dedicated healthcare professional based in Kaduna, Nigeria. Driven by compassion for the less privileged, she founded Maimun Health Care Foundation in 2024 to bridge the gap in skincare access for underserved communities.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Through her leadership, the foundation has conducted multiple community outreach programs, reaching hundreds of patients across Kaduna State with free consultations and treatment packages.
              </p>
              <p className="text-gray-500 leading-relaxed">
                Her work at SSBC Skin Care Clinic combined with her passion for community health continues to transform lives one patient at a time.
              </p>
            </div>
          </div>
        </div>
      </section>   
        </div>
    )
}