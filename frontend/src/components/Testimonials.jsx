import React from "react";

function Testimonials() {
  return (
    <>
      <section className="bg-black py-12 px-4 sm:px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#00bcd4] uppercase tracking-[3px] sm:tracking-[5px] font-semibold">
              Success Stories
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4">
              Trusted By
              <span className="text-[#00bcd4]"> Hundreds Of Clients</span>
            </h2>

            <p className="text-gray-400 max-w-3xl mx-auto mt-6">
              Real experiences from clients who transformed their events into
              unforgettable memories.
            </p>
          </div>

          {/* Asymmetrical Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Large Story */}
            <div className="lg:col-span-2 bg-[#111] rounded-3xl p-6 sm:p-10 border border-gray-800 hover:border-[#00bcd4] transition-all duration-500">
              <div className="text-5xl sm:text-7xl text-[#00bcd4]">“</div>

              <p className="text-lg sm:text-2xl text-white leading-relaxed">
                Our corporate summit was attended by more than 2,000 guests. The
                planning, execution and management were absolutely flawless.
              </p>

              <div className="flex items-center gap-4 mt-8 sm:mt-10">
                <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full bg-gradient-to-r from-[#00bcd4] to-[#007c91] flex items-center justify-center text-white text-2xl font-bold">
                  R
                </div>

                <div>
                  <h4 className="text-white font-bold">Rahul Sharma</h4>
                  <p className="text-gray-400">CEO, TechVision</p>
                </div>
              </div>
            </div>

            {/* Rating Card */}
            <div className="bg-gradient-to-br from-[#00bcd4] to-[#007c91] rounded-3xl p-8 sm:p-10 flex flex-col justify-center items-center">
              <h2 className="text-5xl sm:text-7xl font-bold text-white">4.9</h2>

              <p className="text-white text-xl mt-3">Average Rating</p>

              <p className="text-white/80 mt-4 text-center">
                Based on 500+ verified client reviews.
              </p>
            </div>

            {/* Story 2 */}
            <div className="bg-[#111] rounded-3xl p-8 border border-gray-800 hover:border-[#00bcd4] transition-all duration-500">
              <h3 className="text-white text-xl font-bold mb-4">
                Dream Wedding
              </h3>

              <p className="text-gray-400">
                Every detail was beautifully arranged. The entire wedding felt
                magical.
              </p>

              <div className="mt-6 text-[#00bcd4] font-semibold">
                Priya & Aman
              </div>
            </div>

            {/* Story 3 */}
            <div className="bg-[#111] rounded-3xl p-8 border border-gray-800 hover:border-[#00bcd4] transition-all duration-500">
              <h3 className="text-white text-xl font-bold mb-4">
                Product Launch
              </h3>

              <p className="text-gray-400">
                The event generated incredible buzz and exceeded all
                expectations.
              </p>

              <div className="mt-6 text-[#00bcd4] font-semibold">
                Startup Founder
              </div>
            </div>

            {/* Story 4 */}
            <div className="bg-[#111] rounded-3xl p-8 border border-gray-800 hover:border-[#00bcd4] transition-all duration-500">
              <h3 className="text-white text-xl font-bold mb-4">
                Music Festival
              </h3>

              <p className="text-gray-400">
                Outstanding crowd management and production quality.
              </p>

              <div className="mt-6 text-[#00bcd4] font-semibold">
                Event Organizer
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#0a0a0a] py-16 md:py-24 px-4 sm:px-6 overflow-hidden">
        <div className="text-center mb-12 md:mb-20">
          <p className="text-[#00bcd4] uppercase tracking-[3px] sm:tracking-[5px] font-semibold">
            Client Love Wall
          </p>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mt-4">
            Why Clients Keep
            <span className="text-[#00bcd4]"> Coming Back</span>
          </h2>
        </div>

        <div className="relative max-w-7xl mx-auto lg:h-[700px] flex flex-col items-center gap-8 lg:block">
          {/* Center Circle */}
          <div className="lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-gradient-to-r from-[#00bcd4] to-[#007c91] flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white">500+</h2>

              <p className="text-white text-lg sm:text-xl">Happy Clients</p>
            </div>
          </div>

          {/* Floating Reviews */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full lg:contents">
            <div className="lg:absolute lg:top-0 lg:left-0 bg-[#111] p-6 rounded-3xl w-full lg:w-72 border border-gray-800 hover:border-[#00bcd4] hover:scale-105 transition-all duration-500">
              <p className="text-white">
                “Best event company we have ever worked with.”
              </p>
              <h4 className="text-[#00bcd4] mt-4">Rahul Sharma</h4>
            </div>

            <div className="lg:absolute lg:top-20 lg:right-10 bg-[#111] p-6 sm:p-8 rounded-3xl w-full lg:w-80 border border-gray-800 hover:border-[#00bcd4] hover:scale-105 transition-all duration-500">
              <p className="text-white">
                “Our wedding felt like a dream. Every guest was impressed.”
              </p>
              <h4 className="text-[#00bcd4] mt-4">Priya & Aman</h4>
            </div>

            <div className="lg:absolute lg:top-20 lg:right-10 bg-[#111] p-6 sm:p-8 rounded-3xl w-full lg:w-80 border border-gray-800 hover:border-[#00bcd4] hover:scale-105 transition-all duration-500">
              <p className="text-white">
                “Our wedding felt like a dream. Every guest was impressed.”
              </p>
              <h4 className="text-[#00bcd4] mt-4">Priya & Aman</h4>
            </div>

            {/* Review 5 */}
            <div className="lg:absolute lg:top-60 lg:left-10 bg-[#111] p-6 rounded-3xl w-full lg:w-64 border border-gray-800 hover:border-[#00bcd4] hover:scale-105 transition-all duration-500">
              <p className="text-white">
                “Outstanding planning and flawless execution.”
              </p>
              <h4 className="text-[#00bcd4] mt-4">Corporate Client</h4>
            </div>

            {/* Review 6 */}
            <div className="lg:absolute lg:top-72 lg:right-24 bg-[#111] p-6 rounded-3xl w-full lg:w-72 border border-gray-800 hover:border-[#00bcd4] hover:scale-105 transition-all duration-500">
              <p className="text-white">
                “Every guest appreciated the arrangements.”
              </p>
              <h4 className="text-[#00bcd4] mt-4">Wedding Client</h4>
            </div>

            {/* Review 7 */}
            <div className="lg:absolute lg:bottom-98 lg:left-[35%] bg-[#111] p-6 rounded-3xl w-full lg:w-72 border border-gray-800 hover:border-[#00bcd4] hover:scale-105 transition-all duration-500">
              <p className="text-white">
                “Best event management company in the region.”
              </p>
              <h4 className="text-[#00bcd4] mt-4">Business Group</h4>
            </div>

            {/* Review 8 */}
            <div className="lg:absolute lg:bottom-20 lg:right-[30%] bg-[#111] p-6 rounded-3xl w-full lg:w-64 border border-gray-800 hover:border-[#00bcd4] hover:scale-105 transition-all duration-500">
              <p className="text-white">
                “Highly recommended for premium events.”
              </p>
              <h4 className="text-[#00bcd4] mt-4">Event Partner</h4>
            </div>

            <div className="lg:absolute lg:bottom-24 lg:left-16 bg-[#111] p-6 sm:p-8 rounded-3xl w-full lg:w-80 border border-gray-800 hover:border-[#00bcd4] hover:scale-105 transition-all duration-500">
              <p className="text-white">
                “The concert management was world-class.”
              </p>
              <h4 className="text-[#00bcd4] mt-4">Music Festival Team</h4>
            </div>

            <div className="lg:absolute lg:bottom-0 lg:right-0 bg-[#111] p-6 sm:p-8 rounded-3xl w-full lg:w-72 border border-gray-800 hover:border-[#00bcd4] hover:scale-105 transition-all duration-500">
              <p className="text-white">
                “Professional, creative and always on time.”
              </p>
              <h4 className="text-[#00bcd4] mt-4">Startup Founder</h4>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Testimonials;
