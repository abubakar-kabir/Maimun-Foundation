export default function DonateNow(){
    return(
        <div>
             {/* Donate Section */}
      <section className="py-40 md:py-52 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Left — Why Donate */}
          <div>
            <h2 className="text-gray-900 text-2xl font-bold mb-6">
              Why Your Donation Matters
            </h2>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-start">
                <div style={{backgroundColor: '#0D9488'}} className="w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-xl">💊</span>
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold mb-1">Funds Free Treatment</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">Your donation directly purchases treatment packages and skincare products for patients who cannot afford care.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div style={{backgroundColor: '#0D9488'}} className="w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-xl">🏘️</span>
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold mb-1">Supports Outreach</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">Funds help our team travel into communities across Kaduna to reach those who cannot come to us.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div style={{backgroundColor: '#0D9488'}} className="w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-xl">❤️</span>
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold mb-1">Restores Dignity</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">Skin conditions cause deep emotional pain. Your gift helps restore confidence and dignity to those suffering.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div style={{backgroundColor: '#EA580C'}} className="w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-xl">📚</span>
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold mb-1">Funds Education</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">We educate communities about skin health so they can identify and manage conditions early.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — How To Donate */}
          <div>
            <div className="bg-[#F0FDFA] p-8 rounded-2xl mb-6">
              <h2 className="text-gray-900 text-2xl font-bold mb-6">
                How To Donate
              </h2>
              <div className="flex flex-col gap-4">
                <div className="bg-white p-4 rounded-xl border border-[#0D9488]/20">
                  <h3 className="text-gray-900 font-bold mb-1">💳 Via Opay</h3>
                  <p className="text-gray-500 text-sm">Account Number: <span className="font-bold text-gray-900">8035953089</span></p>
                  <p className="text-gray-500 text-sm">Account Name: <span className="font-bold text-gray-900">Dr. Maimuna Sani Stores</span></p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-[#0D9488]/20">
                  <h3 className="text-gray-900 font-bold mb-1">📞 Via Phone</h3>
                  <p className="text-gray-500 text-sm">Call or WhatsApp us to arrange donation:</p>
                  <p className="font-bold text-gray-900 text-lg mt-1">08035953089</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-[#0D9488]/20">
                  <h3 className="text-gray-900 font-bold mb-1">🎁 In-Kind Donations</h3>
                  <p className="text-gray-500 text-sm">We also accept food, water, drinks and skincare products. Contact us to arrange delivery.</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a 
              href="https://wa.me/2348035953089" 
              target="_blank"
              style={{backgroundColor: '#25D366', color: 'white', padding: '18px 48px', fontSize: '18px', borderRadius: '50px', fontWeight: '700', textDecoration: 'none', display: 'block', textAlign: 'center'}}
            >
              💬 Contact Us On WhatsApp
            </a>
          </div>

        </div>
      </section>

      {/* Impact Section */}
      <section className="py-32 md:py-40 px-6 bg-[#F0FDFA] flex justify-center">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#0D9488] uppercase tracking-widest text-sm font-semibold mb-4">
            Your Impact
          </p>
          <h2 className="text-gray-900 text-3xl md:text-4xl font-bold mb-12">
            What Your Donation Can Do
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 style={{color: '#0D9488'}} className="text-4xl font-bold mb-2">₦2,000</h3>
              <p className="text-gray-500 text-sm">Provides a full skincare care package for one patient</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 style={{color: '#0D9488'}} className="text-4xl font-bold mb-2">₦5,000</h3>
              <p className="text-gray-500 text-sm">Funds a free consultation and treatment for one family</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 style={{color: '#0D9488'}} className="text-4xl font-bold mb-2">₦20,000</h3>
              <p className="text-gray-500 text-sm">Sponsors a full community outreach event reaching 20+ people</p>
            </div>
          </div>
        </div>
      </section>

        </div>
    )
}