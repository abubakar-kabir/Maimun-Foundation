export default function WhatWeDo() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero Section */}
      <section style={{backgroundColor: '#0D9488'}} className="py-40 md:py-52 px-6 text-center flex justify-center items-center flex-col">
        <p className="text-white/70 uppercase tracking-widest text-sm font-semibold mb-4">
          Our Work
        </p>
        <h1 className="text-white text-4xl md:text-5xl font-bold mb-4">
          What We Do
        </h1>
        <p className="text-white/80 text-lg max-w-xl mx-auto">
          We bring free skincare treatment and education directly to underserved communities across Kaduna State.
        </p>
      </section>

      {/* Services Section */}
      <section className="py-40 md:py-52 px-6 bg-white flex justify-center items-center flex-col">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#0D9488] uppercase tracking-widest text-sm font-semibold mb-4">
              Our Services
            </p>
            <h2 className="text-gray-900 text-3xl md:text-4xl font-bold mb-4">
              How We Help
            </h2>
            <div className="flex justify-center mb-12">
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Every service we provide is completely free for those who cannot afford care.
            </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F0FDFA] p-8 rounded-2xl">
              <div style={{backgroundColor: '#0D9488'}} className="w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-2xl">🩺</span>
              </div>
              <h3 className="text-gray-900 font-bold text-xl mb-3">Free Consultations</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                We provide free medical consultations for various skin conditions including vitiligo, lesions and disorders. No payment required — everyone deserves proper diagnosis.
              </p>
            </div>
            <div className="bg-[#F0FDFA] p-8 rounded-2xl">
              <div style={{backgroundColor: '#0D9488'}} className="w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-2xl">💊</span>
              </div>
              <h3 className="text-gray-900 font-bold text-xl mb-3">Treatment & Care Packages</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                We distribute free treatment packages and skincare products to patients who cannot afford them. Your donations make this possible.
              </p>
            </div>
            <div className="bg-[#F0FDFA] p-8 rounded-2xl">
              <div style={{backgroundColor: '#0D9488'}} className="w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-2xl">🏘️</span>
              </div>
              <h3 className="text-gray-900 font-bold text-xl mb-3">Community Outreach</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Our team goes directly into communities across Kaduna to reach those who cannot come to us. We bring healthcare to their doorstep.
              </p>
            </div>
            <div className="bg-[#F0FDFA] p-8 rounded-2xl">
              <div style={{backgroundColor: '#0D9488'}} className="w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-2xl">📚</span>
              </div>
              <h3 className="text-gray-900 font-bold text-xl mb-3">Health Education</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                We educate communities about skin health, proper skincare routines and how to identify conditions early for better treatment outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-32 md:py-40 px-6 bg-[#F0FDFA] flex justify-center">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#0D9488] uppercase tracking-widest text-sm font-semibold mb-4">
              Real Results
            </p>
            <h2 className="text-gray-900 text-3xl md:text-4xl font-bold mb-4">
              Lives We Have Transformed
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              These transformations were achieved through free treatment provided by our foundation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/images/face-before-after.jpg"
                alt="Skin Treatment Results"
                className="w-full h-72 object-cover object-center"
              />
              <div className="bg-white p-4">
                <h3 className="text-gray-900 font-bold text-lg">Skin Condition Treatment</h3>
                <p className="text-gray-500 text-sm mt-1">Complete skin restoration achieved</p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/images/leg-before-after.jpg"
                alt="Skin Lesion Treatment Results"
                className="w-full h-72 object-cover object-center"
              />
              <div className="bg-white p-4">
                <h3 className="text-gray-900 font-bold text-lg">Skin Lesion Treatment</h3>
                <p className="text-gray-500 text-sm mt-1">Remarkable healing after care package</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{backgroundColor: '#0D9488'}} className="py-32 md:py-40 px-6 text-center">
        <h2 className="text-white text-3xl md:text-4xl font-bold mb-6">
          Want To Support Our Work?
        </h2>
          <div className="flex justify-center mb-12">
        <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
          Your donation directly funds free treatments and care packages for those who need it most.
        </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="/donate" style={{backgroundColor: '#EA580C', color: 'white', padding: '18px 48px', fontSize: '18px', borderRadius: '50px', fontWeight: '700', textDecoration: 'none'}}>
            Donate Now
          </a>
          <a href="/contact" style={{border: '2px solid white', color: 'white', padding: '16px 48px', fontSize: '18px', borderRadius: '50px', fontWeight: '700', textDecoration: 'none'}}>
            Volunteer With Us
          </a>
        </div>
      </section>

    </main>
  )
}