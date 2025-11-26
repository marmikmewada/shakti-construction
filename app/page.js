"use client"

import { useState } from "react"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="font-sans m-0 p-0 bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#1a472a] to-[#2d5a3d] py-3 sticky top-0 z-50 shadow-md border-b-4 border-[#ff6b35]">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="text-white">
            <h1 className="m-0 text-xl md:text-2xl font-bold tracking-wide">SHAKTI CONSTRUCTION</h1>
            <p className="m-0 text-xs md:text-sm text-gray-200">Labour Supply & Sub-Contracting Services</p>
          </div>

          <button
            className="md:hidden bg-transparent border-none text-white text-2xl cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>

          <nav
            className={`${mobileMenuOpen ? "flex flex-col absolute top-full left-0 right-0 bg-[#1a472a] p-4" : "hidden"} md:flex md:flex-row gap-5 items-center`}
          >
            <a
              onClick={() => scrollToSection("home")}
              className="text-white no-underline text-sm md:text-base cursor-pointer hover:text-[#ff6b35] transition-colors py-2 md:py-0"
            >
              Home
            </a>
            <a
              onClick={() => scrollToSection("about")}
              className="text-white no-underline text-sm md:text-base cursor-pointer hover:text-[#ff6b35] transition-colors py-2 md:py-0"
            >
              About
            </a>
            <a
              onClick={() => scrollToSection("services")}
              className="text-white no-underline text-sm md:text-base cursor-pointer hover:text-[#ff6b35] transition-colors py-2 md:py-0"
            >
              Services
            </a>
            <a
              onClick={() => scrollToSection("experience")}
              className="text-white no-underline text-sm md:text-base cursor-pointer hover:text-[#ff6b35] transition-colors py-2 md:py-0"
            >
              Experience
            </a>
            <a
              onClick={() => scrollToSection("areas")}
              className="text-white no-underline text-sm md:text-base cursor-pointer hover:text-[#ff6b35] transition-colors py-2 md:py-0"
            >
              Coverage
            </a>
            <a
              onClick={() => scrollToSection("contact")}
              className="text-white no-underline text-sm md:text-base cursor-pointer hover:text-[#ff6b35] transition-colors py-2 md:py-0"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      <section
        id="home"
        className="relative bg-cover bg-center min-h-[450px] md:min-h-[550px] flex items-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&h=900&fit=crop&q=80)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Skilled Construction Labour &<br />
            Sub Contracting Work Across Gujarat
          </h2>
          <p className="text-lg md:text-2xl text-[#ffcc00] font-semibold mb-5">
            Experienced Team • Honest Work • Proper Finishing
          </p>
          <p className="text-base md:text-lg leading-relaxed mb-8 max-w-3xl">
            Shakti Construction Manpower Services is a trusted name for construction labour supply and sub-contracting
            work. Our company started from Mehsana, working on small sites and small contracts. Today, we mainly work in
            Gandhinagar, Ahmedabad and nearby areas, providing skilled labour for developers, contractors and house
            owners.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-[#ff6b35] text-white border-none py-3 px-6 text-base rounded cursor-pointer hover:bg-[#e55a25] transition-colors font-semibold"
            >
              Call for Labour Requirement
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-white text-[#1a472a] border-none py-3 px-6 text-base rounded cursor-pointer hover:bg-gray-100 transition-colors font-semibold"
            >
              Request Site Estimate
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 md:py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a472a] mb-8 text-center border-b-4 border-[#ff6b35] inline-block pb-2">
            About Shakti Construction
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12 mt-10">
            <div>
              <h3 className="text-2xl font-bold text-[#2d5a3d] mb-4">Our Story - From Mehsana to Gandhinagar</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our company was established in 2008 in Mehsana district. In the beginning, we started with just 4-5
                labour members, taking small plastering and finishing contracts from local house owners and small
                builders.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                The first major project we handled was a residential society plastering work in Mehsana town in 2010.
                That project gave us good experience and reputation. After that, we slowly started getting contracts
                from developers.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                In 2013, we expanded to Gandhinagar when one of our satisfied clients - a builder from Mehsana - started
                a housing project there. He trusted our work and gave us the complete finishing contract. Since then,
                Gandhinagar and Ahmedabad have become our main working areas.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Today, we have a regular team of 25-30 skilled labourers and we handle 3-4 medium-size projects at the
                same time. Many of our workers have been with us for more than 5-7 years, which helps maintain
                consistent quality.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=450&fit=crop&q=80"
                alt="Construction work site"
                className="w-full h-64 object-cover rounded shadow-lg mb-4"
              />
              <img
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&h=450&fit=crop&q=80"
                alt="Labour team working"
                className="w-full h-64 object-cover rounded shadow-lg"
              />
            </div>
          </div>

          {/* Company Values */}
          <div className="bg-white p-6 md:p-8 rounded shadow-md mb-10">
            <h3 className="text-2xl font-bold text-[#2d5a3d] mb-6 text-center">What Makes Us Different</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">🏗️</div>
                <h4 className="font-bold text-lg mb-2 text-[#1a472a]">Direct Owner Management</h4>
                <p className="text-gray-600 text-sm">
                  Company is managed directly by the owner. No middlemen, clear communication, quick decisions.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">👷</div>
                <h4 className="font-bold text-lg mb-2 text-[#1a472a]">Experienced Labour Team</h4>
                <p className="text-gray-600 text-sm">
                  Most workers have been with us for 5+ years. They know the work properly and are well-trained.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">✅</div>
                <h4 className="font-bold text-lg mb-2 text-[#1a472a]">Quality & Discipline</h4>
                <p className="text-gray-600 text-sm">
                  Regular site supervision, proper finishing, timely completion. No compromise on quality.
                </p>
              </div>
            </div>
          </div>

          {/* What We Believe */}
          <div className="bg-[#f0f7f4] p-6 md:p-8 rounded border-l-4 border-[#ff6b35]">
            <h3 className="text-xl font-bold text-[#1a472a] mb-4">Our Working Principles</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-[#ff6b35] font-bold mr-2">→</span> Work should be straightforward and honest - no
                hidden costs, no delays
              </li>
              <li className="flex items-start">
                <span className="text-[#ff6b35] font-bold mr-2">→</span> Labour should be skilled and well-behaved on
                site
              </li>
              <li className="flex items-start">
                <span className="text-[#ff6b35] font-bold mr-2">→</span> Developer's time should not be wasted - we
                complete work as per schedule
              </li>
              <li className="flex items-start">
                <span className="text-[#ff6b35] font-bold mr-2">→</span> Finishing should be neat and long-lasting
              </li>
              <li className="flex items-start">
                <span className="text-[#ff6b35] font-bold mr-2">→</span> Clear communication throughout the project
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 md:py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a472a] mb-8 text-center border-b-4 border-[#ff6b35] inline-block pb-2">
            Our Services
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {/* Service 1 */}
            <div className="bg-gray-50 rounded shadow hover:shadow-lg transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&h=300&fit=crop&q=80"
                alt="Construction labour"
                className="w-full h-48 object-cover rounded-t"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#1a472a] mb-3">Construction Labour Supply</h3>
                <p className="text-gray-700 text-sm mb-3">
                  Skilled & semi-skilled labour teams for all types of construction work:
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Mason & helper teams</li>
                  <li>• Tile & stone laying</li>
                  <li>• Plaster & POP work</li>
                  <li>• Flooring labour</li>
                  <li>• Waterproofing crew</li>
                  <li>• Finishing labour</li>
                </ul>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-gray-50 rounded shadow hover:shadow-lg transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=500&h=300&fit=crop&q=80"
                alt="Builder contracting"
                className="w-full h-48 object-cover rounded-t"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#1a472a] mb-3">Sub-Contracting for Builders</h3>
                <p className="text-gray-700 text-sm mb-3">Regular work with developers in Gandhinagar & Ahmedabad:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Complete plastering packages</li>
                  <li>• Flooring contracts</li>
                  <li>• Internal & external finishing</li>
                  <li>• Society building labour work</li>
                  <li>• Apartment scheme finishing</li>
                </ul>
              </div>
            </div>

            {/* Service 3 */}
            <div className="bg-gray-50 rounded shadow hover:shadow-lg transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=500&h=300&fit=crop&q=80"
                alt="Industrial work"
                className="w-full h-48 object-cover rounded-t"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#1a472a] mb-3">Industrial Construction</h3>
                <p className="text-gray-700 text-sm mb-3">Labour support for industrial projects:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Factory construction</li>
                  <li>• Industrial sheds</li>
                  <li>• Godown building work</li>
                  <li>• Industrial flooring</li>
                  <li>• Wall finishing & repair</li>
                </ul>
              </div>
            </div>

            {/* Service 4 */}
            <div className="bg-gray-50 rounded shadow hover:shadow-lg transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=300&fit=crop&q=80"
                alt="House construction"
                className="w-full h-48 object-cover rounded-t"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#1a472a] mb-3">Residential Site Labour</h3>
                <p className="text-gray-700 text-sm mb-3">Specializing in Gandhinagar sector houses:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Complete house construction</li>
                  <li>• Renovation & repair</li>
                  <li>• Interior finishing work</li>
                  <li>• Addition & modification</li>
                </ul>
              </div>
            </div>

            {/* Service 5 */}
            <div className="bg-gray-50 rounded shadow hover:shadow-lg transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&h=300&fit=crop&q=80"
                alt="Plastering work"
                className="w-full h-48 object-cover rounded-t"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#1a472a] mb-3">Plastering Work (Specialised)</h3>
                <p className="text-gray-700 text-sm mb-3">Expert plastering team with proper finishing:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Internal plaster - smooth finish</li>
                  <li>• External plaster with curing</li>
                  <li>• Fine leveling & alignment</li>
                  <li>• POP base work</li>
                  <li>• Neat wall finish</li>
                </ul>
              </div>
            </div>

            {/* Service 6 */}
            <div className="bg-gray-50 rounded shadow hover:shadow-lg transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=500&h=300&fit=crop&q=80"
                alt="Flooring"
                className="w-full h-48 object-cover rounded-t"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#1a472a] mb-3">Flooring & Tile Work</h3>
                <p className="text-gray-700 text-sm mb-3">All types of flooring work:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Ceramic tile laying</li>
                  <li>• Granite & marble fitting</li>
                  <li>• Stone work</li>
                  <li>• Industrial concrete flooring</li>
                  <li>• Floor leveling</li>
                </ul>
              </div>
            </div>

            {/* Service 7 */}
            <div className="bg-gray-50 rounded shadow hover:shadow-lg transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&h=300&fit=crop&q=80"
                alt="Waterproofing"
                className="w-full h-48 object-cover rounded-t"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#1a472a] mb-3">Waterproofing Solutions</h3>
                <p className="text-gray-700 text-sm mb-3">Long-lasting waterproofing treatment:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Bathroom waterproofing</li>
                  <li>• Terrace treatment</li>
                  <li>• Wall seepage repair</li>
                  <li>• Chemical coating application</li>
                  <li>• Damp proofing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Experience Section */}
      <section id="experience" className="py-12 md:py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a472a] mb-8 text-center border-b-4 border-[#ff6b35] inline-block pb-2">
            Our Experience & Projects
          </h2>

          <p className="text-gray-700 text-center mb-10 text-lg max-w-4xl mx-auto mt-8">
            We have successfully completed labour supply and sub-contracting work for residential, commercial and
            industrial projects across Gujarat. Most of our clients are repeat customers who trust our work quality and
            timely completion.
          </p>

          {/* Project Types */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&h=350&fit=crop&q=80"
                alt="Residential societies"
                className="w-full h-44 object-cover"
              />
              <div className="p-4 text-center">
                <h4 className="font-bold text-lg text-[#1a472a]">Residential Societies</h4>
                <p className="text-sm text-gray-600 mt-2">Complete finishing work for apartment complexes</p>
              </div>
            </div>

            <div className="bg-white rounded shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=350&fit=crop&q=80"
                alt="Developer projects"
                className="w-full h-44 object-cover"
              />
              <div className="p-4 text-center">
                <h4 className="font-bold text-lg text-[#1a472a]">Developer Projects</h4>
                <p className="text-sm text-gray-600 mt-2">Regular contracts with builders & developers</p>
              </div>
            </div>

            <div className="bg-white rounded shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=500&h=350&fit=crop&q=80"
                alt="Independent houses"
                className="w-full h-44 object-cover"
              />
              <div className="p-4 text-center">
                <h4 className="font-bold text-lg text-[#1a472a]">Gandhinagar Sector Houses</h4>
                <p className="text-sm text-gray-600 mt-2">Individual house construction & renovation</p>
              </div>
            </div>

            <div className="bg-white rounded shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1565008576549-57569a49371d?w=500&h=350&fit=crop&q=80"
                alt="Industrial"
                className="w-full h-44 object-cover"
              />
              <div className="p-4 text-center">
                <h4 className="font-bold text-lg text-[#1a472a]">Industrial Buildings</h4>
                <p className="text-sm text-gray-600 mt-2">Factory sheds, godowns & warehouse work</p>
              </div>
            </div>
          </div>

          {/* Work Gallery */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-[#1a472a] mb-6 text-center">Our Work in Progress</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop&q=80"
                alt="Work site 1"
                className="w-full h-56 object-cover rounded shadow"
              />
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop&q=80"
                alt="Work site 2"
                className="w-full h-56 object-cover rounded shadow"
              />
              <img
                src="https://images.unsplash.com/photo-1597476397202-d9ab5c584eaf?w=600&h=400&fit=crop&q=80"
                alt="Work site 3"
                className="w-full h-56 object-cover rounded shadow"
              />
              <img
                src="https://images.unsplash.com/photo-1632778149544-9911ed633f9a?w=600&h=400&fit=crop&q=80"
                alt="Work site 4"
                className="w-full h-56 object-cover rounded shadow"
              />
              <img
                src="https://images.unsplash.com/photo-1599619351208-3e6906b5e0c0?w=600&h=400&fit=crop&q=80"
                alt="Work site 5"
                className="w-full h-56 object-cover rounded shadow"
              />
              <img
                src="https://images.unsplash.com/photo-1617791160588-241658c0f566?w=600&h=400&fit=crop&q=80"
                alt="Work site 6"
                className="w-full h-56 object-cover rounded shadow"
              />
            </div>
          </div>

          {/* Gandhinagar Sectors Experience */}
          <div className="bg-gradient-to-r from-[#1a472a] to-[#2d5a3d] text-white p-6 md:p-10 rounded shadow-lg">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
              Strong Experience in Gandhinagar Sector Houses
            </h3>
            <p className="text-center mb-6 text-lg">
              We have handled complete construction and finishing work in many Gandhinagar sectors:
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              <span className="bg-white text-[#1a472a] px-4 py-2 rounded font-semibold text-sm">Sector 7</span>
              <span className="bg-white text-[#1a472a] px-4 py-2 rounded font-semibold text-sm">Sector 11</span>
              <span className="bg-white text-[#1a472a] px-4 py-2 rounded font-semibold text-sm">Sector 21</span>
              <span className="bg-white text-[#1a472a] px-4 py-2 rounded font-semibold text-sm">Sector 22</span>
              <span className="bg-white text-[#1a472a] px-4 py-2 rounded font-semibold text-sm">Sector 24</span>
              <span className="bg-white text-[#1a472a] px-4 py-2 rounded font-semibold text-sm">Sector 27</span>
              <span className="bg-white text-[#1a472a] px-4 py-2 rounded font-semibold text-sm">Sector 28</span>
              <span className="bg-white text-[#1a472a] px-4 py-2 rounded font-semibold text-sm">Sector 29</span>
              <span className="bg-[#ff6b35] text-white px-4 py-2 rounded font-semibold text-sm">...and many more</span>
            </div>
            <div className="bg-white/10 p-5 rounded">
              <h4 className="font-bold text-lg mb-3">Common Services in Sector Houses:</h4>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center">
                  <span className="mr-2">✓</span> Complete plastering (internal & external)
                </div>
                <div className="flex items-center">
                  <span className="mr-2">✓</span> Tile work in all rooms
                </div>
                <div className="flex items-center">
                  <span className="mr-2">✓</span> POP base in bedrooms
                </div>
                <div className="flex items-center">
                  <span className="mr-2">✓</span> Granite & marble flooring
                </div>
                <div className="flex items-center">
                  <span className="mr-2">✓</span> Bathroom waterproofing & tiling
                </div>
                <div className="flex items-center">
                  <span className="mr-2">✓</span> Kitchen platform tile work
                </div>
              </div>
            </div>
          </div>

          {/* Client Testimonial Style Section */}
          <div className="mt-12 bg-white p-6 md:p-8 rounded shadow border-l-4 border-[#ff6b35]">
            <p className="text-gray-700 text-lg italic mb-4">
              "Most clients continue working with us because we finish work properly and the owner personally checks
              quality and labour discipline. We believe in building long-term relationships through honest work and
              proper finishing."
            </p>
            <p className="text-[#1a472a] font-bold">- Shakti Construction Team</p>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section id="areas" className="py-12 md:py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a472a] mb-8 text-center border-b-4 border-[#ff6b35] inline-block pb-2">
            Service Coverage Areas
          </h2>

          <div className="mt-10">
            <p className="text-lg text-gray-700 text-center mb-8">
              We work only in Gujarat. Our main service locations are:
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              <div className="bg-gradient-to-br from-[#1a472a] to-[#2d5a3d] text-white p-6 rounded shadow-lg text-center">
                <h3 className="text-2xl font-bold mb-2">Gandhinagar</h3>
                <p className="text-sm">All sectors & surrounding areas</p>
                <p className="text-xs mt-2 text-gray-300">(Primary service area)</p>
              </div>

              <div className="bg-gradient-to-br from-[#2d5a3d] to-[#3d6a4d] text-white p-6 rounded shadow-lg text-center">
                <h3 className="text-2xl font-bold mb-2">Ahmedabad</h3>
                <p className="text-sm">City & nearby regions</p>
                <p className="text-xs mt-2 text-gray-300">(Regular projects)</p>
              </div>

              <div className="bg-gradient-to-br from-[#3d6a4d] to-[#4d7a5d] text-white p-6 rounded shadow-lg text-center">
                <h3 className="text-2xl font-bold mb-2">Mehsana</h3>
                <p className="text-sm">City & district areas</p>
                <p className="text-xs mt-2 text-gray-300">(Our origin place)</p>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="font-bold text-xl text-[#1a472a] mb-4 text-center">Other Service Locations:</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                <div className="bg-white p-4 rounded shadow-sm border-l-4 border-[#ff6b35]">
                  <p className="font-semibold text-[#2d5a3d]">Kalol</p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm border-l-4 border-[#ff6b35]">
                  <p className="font-semibold text-[#2d5a3d]">Santej</p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm border-l-4 border-[#ff6b35]">
                  <p className="font-semibold text-[#2d5a3d]">Chhatral</p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm border-l-4 border-[#ff6b35]">
                  <p className="font-semibold text-[#2d5a3d]">Adalaj</p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm border-l-4 border-[#ff6b35]">
                  <p className="font-semibold text-[#2d5a3d]">Kudasan</p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm border-l-4 border-[#ff6b35]">
                  <p className="font-semibold text-[#2d5a3d]">Sanand</p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm border-l-4 border-[#ff6b35]">
                  <p className="font-semibold text-[#2d5a3d]">Kadi</p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm border-l-4 border-[#ff6b35]">
                  <p className="font-semibold text-[#2d5a3d]">Nearby industrial areas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 md:py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a472a] mb-8 text-center border-b-4 border-[#ff6b35] inline-block pb-2">
            Contact Us
          </h2>

          <div className="grid md:grid-cols-2 gap-10 mt-10">
            <div>
              <h3 className="text-2xl font-bold text-[#1a472a] mb-5">Shakti Construction Manpower Services</h3>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="text-[#ff6b35] text-2xl mr-4">📍</div>
                  <div>
                    <p className="font-semibold text-[#2d5a3d]">Office Address:</p>
                    <p className="text-gray-700">
                      Radhe Square, Kudasan,
                      <br />
                      Gandhinagar - 382421, Gujarat
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="text-[#ff6b35] text-2xl mr-4">📞</div>
                  <div>
                    <p className="font-semibold text-[#2d5a3d]">Phone / WhatsApp:</p>
                    <p className="text-gray-700">+91 XXXXX XXXXX</p>
                    <p className="text-sm text-gray-500">(Call between 9 AM to 7 PM)</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="text-[#ff6b35] text-2xl mr-4">✉️</div>
                  <div>
                    <p className="font-semibold text-[#2d5a3d]">Email:</p>
                    <p className="text-gray-700">shakticonstruction@example.com</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#f0f7f4] p-5 rounded border-l-4 border-[#ff6b35]">
                <h4 className="font-bold text-[#1a472a] mb-3">For Labour Requirement or Sub-Contracting Work:</h4>
                <p className="text-gray-700 text-sm mb-3">
                  Feel free to call or WhatsApp us with your project details. We will visit the site, understand the
                  requirements and provide you with a proper estimate.
                </p>
                <p className="text-gray-700 text-sm font-semibold">
                  We work with honesty, proper finishing and long experience.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded shadow-lg border border-gray-200">
              <h3 className="text-xl font-bold text-[#1a472a] mb-5">Send us a message</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#ff6b35]"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#ff6b35]"
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Project Location</label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#ff6b35]"
                    placeholder="e.g. Gandhinagar Sector 21"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Type of Work Required</label>
                  <select className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#ff6b35]">
                    <option>Select service type</option>
                    <option>Labour Supply</option>
                    <option>Plastering Work</option>
                    <option>Flooring Work</option>
                    <option>Waterproofing</option>
                    <option>Complete Sub-Contract</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Message / Project Details</label>
                  <textarea
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#ff6b35] h-24"
                    placeholder="Brief details about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#ff6b35] text-white py-3 rounded font-semibold hover:bg-[#e55a25] transition-colors"
                >
                  Send Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a472a] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-xl font-bold mb-2">Shakti Construction Manpower Services</h3>
          <p className="text-sm text-gray-300 mb-4">
            Trusted construction labour supplier in Gujarat | Gandhinagar | Ahmedabad | Mehsana
          </p>
          <p className="text-xs text-gray-400">© 2025 Shakti Construction. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
