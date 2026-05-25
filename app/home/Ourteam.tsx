export default function Ourteam(){
    return(
        <div>
            
      {/* Team Section */}
      <section className="py-40 md:py-52 px-6 bg-mhf-light min-h-screen flex justify-center">
      <div className="w-full max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#0D9488] uppercase tracking-widest text-lg font-semibold mb-4">
            Our Team
          </p>
          <h2 className="text-gray-900 text-3xl md:text-4xl font-bold mb-4">
            Dedicated People Behind The Mission
          </h2>
          <div className="flex justify-center mb-12">
          <p className="text-gray-500 text-lg max-w-2xl text-center">
            Our volunteer medical team goes into communities across Kaduna to bring free skincare treatment directly to those who need it most.
          </p>
          </div>
        </div>

          {/* Team Photo */}
        <div className="rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="/images/team.jpg" 
              alt="MHF Team doing community outreach"
              className="w-full h-96 object-cover object-center"
            />
            <div className="bg-[#F0FDFA] p-6 text-center">
              <h3 className="text-gray-900 font-bold text-xl mb-2">
                Dr. Maimuna Sani Stores & Team
              </h3>
              <p className="text-gray-500 text-sm">
                Conducting free community outreach and skincare treatment in Kaduna State
              </p>
            </div>
          </div>
        </div>
      </section>
        </div>
    )
}