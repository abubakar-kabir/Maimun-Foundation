export default function Contactdetails(){
    return(
        <div>
          {/* Contact Details + Form */}
      <section className="py-40 md:py-52 px-6 pb-40 md:pb-52">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Left — Contact Info */}
          <div>
            <h2 className="text-gray-900 text-2xl font-bold mb-8">
              Our Information
            </h2>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-start">
                <div style={{backgroundColor: '#0D9488'}} className="w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-xl">📍</span>
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold mb-1">Address</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">1B SSBC Skin Care Clinic, Manema House, Unguwan Rimi, Kaduna State</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div style={{backgroundColor: '#0D9488'}} className="w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-xl">📞</span>
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold mb-1">Phone</h3>
                  <p className="text-gray-500 text-sm">08035953089</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div style={{backgroundColor: '#EA580C'}} className="w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-xl">💳</span>
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold mb-1">Donate via Opay</h3>
                  <p className="text-gray-500 text-sm">Account: 8035953089</p>
                  <p className="text-gray-500 text-sm">Name: Dr. Maimuna Sani Stores</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div style={{backgroundColor: '#0D9488'}} className="w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-xl">🕐</span>
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold mb-1">Working Hours</h3>
                  <p className="text-gray-500 text-sm">Monday — Saturday</p>
                  <p className="text-gray-500 text-sm">8:00 AM — 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        
          {/* Right — Contact Form */}
          <div className="bg-[#F0FDFA] p-8 rounded-2xl">
            <h2 className="text-gray-900 text-2xl font-bold mb-6">
              Send A Message
            </h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-gray-700 text-sm font-semibold mb-2 block">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Your full name"
                  className="w-full border border-gray-300 bg-white rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-[#0D9488] text-sm"
                />
              </div>
              <div>
                <label className="text-gray-700 text-sm font-semibold mb-2 block">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="Your phone number"
                  className="w-full border border-gray-300 bg-white rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-[#0D9488] text-sm"
                />
              </div>
              <div>
                <label className="text-gray-700 text-sm font-semibold mb-2 block">Reason For Contact</label>
                <select className="w-full border border-gray-300 bg-white rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-[#0D9488] text-sm">
                  <option>I need free treatment</option>
                  <option>I want to volunteer</option>
                  <option>I want to donate</option>
                  <option>Partnership inquiry</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-gray-700 text-sm font-semibold mb-2 block">Message</label>
                <textarea 
                  placeholder="Tell us how we can help you..."
                  rows={4}
                  className="w-full border border-gray-300 bg-white rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-[#0D9488] text-sm resize-none"
                />
              </div>
              <button  className="bg-green-500 text-white py-4 rounded-xl font-bold hover:opacity-90 transition text-base">
                Send Message
              </button>
            </div>
          </div>

        </div>
      </section> 

        </div>
    )
}