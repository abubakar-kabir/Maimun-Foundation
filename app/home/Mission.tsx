export default function Mission() {
    return (
        <div>
            <section className="py-40 md:py-52 px-6 bg-white flex justify-center ">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <p className="text-mhf-teal uppercase tracking-widest text-lg font-semibold mb-4">
            Our Mission
          </p>
          <h2 className="text-gray-900 text-3xl md:text-4xl font-bold mb-6">
            Healthcare Is A Right, Not A Privilege
          </h2>
          <p className="text-gray-500 text-xl max-w-2xl mb-12 leading-relaxed mx-auto">
            At Maimun Health Care Foundation,we believe everyone deserves access to proper
            skin care. We treat various skin conditions including vitiligo,lesions 
            and disorders for those who cannot afford care. We empower communities through
            education, support and medical care.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative bg-[#ccfbf1] p-8 rounded-2xl overflow-hidden">
              <div className="absolute -top-4 -right-4 h-12 w-12 rounded-full bg-mhf-teal/20 border border-mhf-teal"></div>
              <div className="text-4xl mb-4">🩺</div>
              <h3 className="text-gray-900 font-bold text-xl mb-3">
                Free Consultations</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  We offer free medical consultations for various skin conditions and disorders
                  to those who cannot afford care
                </p>
            </div>
            <div className="relative bg-[#ccfbf1] p-8 rounded-2xl overflow-hidden">
              <div className="absolute -top-4 -right-4 h-12 w-12 rounded-full bg-mhf-teal/20 border border-mhf-teal"></div>
              <div className="text-4xl mb-4">💊</div>
              <h3 className="text-gray-900 font-bold text-xl mb-3">Treatment support</h3>
              <p className="text-gray-500 text-sm leading-relaxed">We provide care packages and 
                treatment support ensuring no one is left behind due to financial constraints
              </p>
            </div>
            <div className="relative bg-[#ccfbf1] p-8 rounded-2xl overflow-hidden">
              <div className="absolute -top-4 -right-4 h-12 w-12 rounded-full bg-mhf-teal/20 border border-mhf-teal"></div>
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-gray-900 font-bold text-xl mb-3">
                Community Care
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed ">
                We collaborate with clinics and volunteers to reach underserved communities across Kaduna State.
              </p>
            </div>
          </div>
        </div>

      </section>
        </div>
    )
}