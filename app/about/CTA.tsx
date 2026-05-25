export default function CTA (){
    return(
        <div>
             {/* CTA */}
      <section style={{backgroundColor: '#0D9488'}} className="py-32 md:py-40 px-6 text-center">
        <h2 className="text-white text-3xl md:text-4xl font-bold mb-6">
          Join Our Mission
        </h2>
        <div className="flex justify-center">
        <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
          Whether you donate, volunteer or spread the word — you can be part of transforming lives in Kaduna.
        </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="/donate" style={{backgroundColor: '#EA580C', color: 'white', padding: '18px 48px', fontSize: '18px', borderRadius: '50px', fontWeight: '700', textDecoration: 'none'}}>
            Donate Now
          </a>
          <a href="/contact" style={{border: '2px solid white', color: 'white', padding: '16px 48px', fontSize: '18px', borderRadius: '50px', fontWeight: '700', textDecoration: 'none'}}>
            Get In Touch
          </a>
        </div>
      </section>
        </div>
    )
}