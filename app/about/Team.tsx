export default function Team(){
    return(
        <div>
      <section style={{backgroundColor: '#F0FDFA'}} className="py-32 md:py-40 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[#0D9488] uppercase tracking-widest text-sm font-semibold mb-4">
            Our Team
          </p>
          <h2 className="text-gray-900 text-3xl font-bold mb-12">
            The People Behind The Mission
          </h2>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/images/team.jpg"
              alt="MHF Team"
              className="w-full h-96 object-cover object-center"
            />
            <div className="bg-white p-6">
              <p className="text-gray-500 text-sm">
                Our dedicated volunteer medical team conducting community outreach across Kaduna State
              </p>
            </div>
          </div>
        </div>
      </section>
        </div>
    )
}