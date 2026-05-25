export default function Results() {
    return(
        <div>
             
      {/* Before/After Results Section */}
      <section className="py-40 md:py-52 px-6 bg-white flex justify-center">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[#0D9488] uppercase tracking-widest text-lg font-semibold mb-4">
            Real Results
          </p>
          <h2 className="text-gray-900 text-3xl md:text-4xl font-bold mb-4">
            Lives We Have Transformed
          </h2>
          <div className="flex justify-center mb-12">
            <p className="text-gray-500 text-lg max-w-2xl text-center">
              Real patients. Real results. These transformations were achieved through free treatment provided by Maimun Health Care Foundation.
            </p>
          </div>

          {/* Before/After Grid */}
          <div className="flex flex-col md:flex-row gap-8 justify-center">
           
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="/images/face-before-after.jpg" 
                alt="Skin Condition Treatment Results"
                className="w-full h-80 object-cover object-center"
              />
              <div className="bg-[#F0FDFA] p-4">
                <h3 className="text-gray-900 font-bold text-lg">Skin Condition Treatment</h3>
                <p className="text-gray-500 text-sm mt-1">Complete skin restoration achieved</p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="/images/leg-before-after.jpg" 
                alt="Skin Lesion Treatment Results"
                className="w-full h-80 object-cover object-center"
              />
              <div className="bg-[#F0FDFA] p-4">
                <h3 className="text-gray-900 font-bold text-lg">Skin Lesion Treatment</h3>
                <p className="text-gray-500 text-sm mt-1">Remarkable healing after care package</p>
              </div>
            </div>
          </div>
        </div>
      </section>
        </div>
    )
}