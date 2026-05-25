export default function Mission(){
    return(
        <div>
      <section className="py-40 md:py-52 px-6 bg-white flex justify-center items-center flex-col">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-[#F0FDFA] p-8 rounded-2xl">
            <div style={{backgroundColor: '#0D9488'}} className="w-14 h-14 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-2xl">🎯</span>
            </div>
            <h2 className="text-gray-900 text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-500 leading-relaxed">
              To provide accessible and affordable healthcare services, prioritizing skin health and wellness for the underprivileged. We strive to empower communities through education, support and medical care, ensuring healthy skin for all.
            </p>
          </div>
          <div className="bg-[#F0FDFA] p-8 rounded-2xl">
            <div style={{backgroundColor: '#EA580C'}} className="w-14 h-14 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-2xl">👁️</span>
            </div>
            <h2 className="text-gray-900 text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-500 leading-relaxed">
              A Nigeria where no one suffers from treatable skin conditions due to lack of access or financial constraints. We envision healthy, confident communities across Kaduna State and beyond.
            </p>
          </div>
        </div>
      </section>    
        </div>
    )
}