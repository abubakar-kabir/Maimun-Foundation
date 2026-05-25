export default function Appeal(){
    return(
        <div>
             {/* Urgent Appeal Section */}
      <section style={{backgroundColor: '#0D9488'}} className="py-40 md:py-52 px-6 flex justify-center">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-white/70 uppercase tracking-widest text-lg font-semibold mb-4">
          Urgent Appeal
        </p>
        <h2 className="text-white text-3xl md:text-5xl font-bold mb-6">
          Your Support Can Change A Life Today
        </h2>
        <div className="flex justify-center mb-10">
          <p className="text-white/80 text-lg max-w-2xl text-center leading-relaxed">
            Every naira donated goes directly to providing free consultations, treatments and care packages for those living with various skin conditions in Kaduna.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="/contact" style={{border: '2px solid white', color: 'white', padding: '16px 48px', fontSize: '18px', borderRadius: '50px', fontWeight: '700', textDecoration: 'none'}}>
            Volunteer With Us
          </a>
        </div>
      </div>
    </section>
        </div>
    )
}