export default function Hero() {
    return (
        <div>
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 md:px-10 py-20">
  {/* Background Image */}
  <div className="absolute inset-0 z-0">
    <img 
      src="/images/crowd.jpg" 
      alt="MHF Community Outreach"
      className="w-full h-full object-cover" />
    {/* Dark overlay so text is readable */}
    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80"></div>
  </div>

  {/* Content on top of image */}
     <div className="relative z-10 flex flex-col items-center">
        <p className="text-white/85 uppercase tracking-widest text-sm mb-4 font-semibold">
          Maimun Health Care Foundation
        </p>
        <h1 className="text-white text-3xl md:text-5xl font-bold max-w-3xl leading-tight mb-6 px-4">
          Restoring Skin Health For The Less Privileged
        </h1>
        <p className="text-white/85 text-xl max-w-2xl mb-12 leading-relaxed">
          We provide free consultations, treatments and care packages for various
          skin conditions including vitiligo in kaduna, Nigeria.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-4 w-full">
          <a href="/donate" style={{backgroundColor: '#ea3c0c', padding: '18px 48px', fontSize: '18px'}} className="text-white rounded-full font-bold hover:opacity-90 transition whitespace-nowrap w-full sm:w-auto text-center">
            Donate Now
          </a>
         <a href="/about" style={{border: '2px solid white', padding: '18px 48px', fontSize: '18px'}} className="text-white rounded-full font-bold hover:bg-white hover:text-[#0D9488] transition whitespace-nowrap w-full sm:w-auto text-center">
          Learn More
        </a>
        </div>
        </div>
      </section>

      {/* year founded box */}
      <section className="bg-mhf-teal py-40 md:py-52 px-6  flex justify-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-8 md:flex-row md:justify-center md:gap-20 text-center">
          <div>
            <h2 className="text-white text-5xl font-bold">2024</h2>
            <p className="text-white text-sm mt-2 tracking-widest uppercase">Year Established</p>
          </div>
          <div>
            <h2 className="text-white text-5xl font-bold">Free</h2>
            <p className="text-white text-sm mt-2 tracking-widest uppercase">Consultations For All</p>
          </div>
          <div>
            <h2 className="text-white text-5xl font-bold">Kaduna</h2>
            <p className="text-white text-sm mt-2 tracking-widest uppercase">Based In Nigeria</p>
          </div>  
        </div>
      </section>
        </div>
    )
}