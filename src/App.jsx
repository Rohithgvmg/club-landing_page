import React from "react";
import StackedHoverButton from "../components/stackedHoverButton.jsx";

// NOTE: Make sure the path to your icons component is correct.
import {
  TechnicalIcon,
  EventManagementIcon,
  SocialMediaIcon,
  AdminIcon,
  DocumentationIcon,
  CompetitiveProgrammingIcon,
  ProjectTeamIcon,
} from '../components/icons.jsx';

export default function MilestoneLanding() {

    const getTeamIcon = (teamName) => {
      switch (teamName) {
        case "Technical": return <TechnicalIcon />;
        case "Event Management": return <EventManagementIcon />;
        case "Social Media": return <SocialMediaIcon />;
        case "Admin": return <AdminIcon />;
        case "Documentation": return <DocumentationIcon />;
        case "Competitive Programming": return <CompetitiveProgrammingIcon />;
        case "Project Team": return <ProjectTeamIcon />;
        default: return null; // Fallback if no icon found
      }
    };

  return (
    <div className="min-h-screen bg-[#fffde7] text-gray-900 font-sans relative overflow-hidden">
      {/* === FUN BACKGROUND ELEMENTS (Page-wide) === */}
      <div className="absolute top-0 left-0 w-48 h-12 bg-pink-400 transform -rotate-12 -translate-x-1/2 -translate-y-1/2 shadow-lg z-0 animate-pulse-slow-1"></div>
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-blue-200 opacity-30 rounded-full transform translate-x-1/2 -rotate-45 z-0 animate-bounce-slow-1"></div>
      <div className="absolute bottom-1/4 left-0 w-40 h-16 bg-yellow-300 transform -rotate-6 -translate-x-1/4 z-0 animate-pulse-slow-3"></div>
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-10 left-1/2 w-4 h-4 bg-green-300 rounded-full opacity-50 animate-sparkle-1"></div>
        <div className="absolute top-[60vh] left-[70vw] w-3 h-3 bg-purple-300 rounded-full opacity-60 animate-sparkle-2"></div>
        <div className="absolute bottom-20 right-1/3 w-5 h-5 bg-pink-300 rounded-full opacity-40 animate-sparkle-3"></div>
      </div>
      <div className="absolute bottom-0 right-0 w-48 h-12 bg-pink-400 transform rotate-12 translate-x-1/2 translate-y-1/2 shadow-lg z-0 animate-pulse-slow-2"></div>
      {/* === END FUN BACKGROUND ELEMENTS (Page-wide) === */}

      {/* Navbar */}
      <nav className="sticky top-0 bg-[#fffde7] z-50 border-b border-gray-300">
        <div className="w-full flex items-center justify-between px-6 md:px-12 py-6">
          <div className="font-extrabold text-4xl">Milestone Club</div>
          <div className="hidden md:flex gap-10 text-md font-medium">
            <a href="#about" className="hover:underline">About</a>
            <a href="#faculty" className="hover:underline">Faculty</a>
            <a href="#teams" className="hover:underline">Teams</a>
            <a href="#projects" className="hover:underline">Projects</a>
          </div>
        </div>
      </nav>

      {/* == HERO SECTION (FULL WIDTH) == */}
      <section className="w-full p-6 md:px-12 md:py-7 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Engage. Improve. Guide.
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8">
              Milestone Club was formed in 2023 with a mission to help people grow and improve their resume.
              We form project teams, complete them on time, and focus only on meaningful events.
            </p>
            <StackedHoverButton>Join Us</StackedHoverButton>
          </div>
          <div className="flex-1 relative w-full mt-12 md:mt-0">
            
            <div className="rounded-lg overflow-hidden relative hover:translate-x-1 hover:translate-y-1 transition-transform duration-300">
              <img
                src="/rocket.png"
                alt="Club teamwork"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* == STATS SECTION (FULL WIDTH & MATCHING FACULTY WIDTH) == */}
      <section className="w-full p-6 md:px-12 mt-16 relative z-10">
        <div className="max-w-7xl mx-auto"> {/* FIX: Added inner container to match faculty width */}
          <div className="w-full p-8 md:py-12 bg-white rounded-lg border-2 border-black shadow-[8px_8px_0_#000]">
            <div className="
              grid grid-cols-1 md:grid-cols-3 gap-8 
              divide-y-2 md:divide-y-0 md:divide-x-2 
              divide-black divide-dashed
            ">
              {[
                { number: "250+", label: "Social Campaigns" },
                { number: "180+", label: "Projects Completed" },
                { number: "120+", label: "Workshops & Events" },
              ].map((stat, i) => (
                <div key={i} className="p-4 text-center">
                  <div className="text-4xl md:text-5xl font-extrabold mb-2">{stat.number}</div>
                  <p className="text-gray-600 font-medium text-lg">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* == WHAT WE DO SECTION (FULL WIDTH) == */}
      <section id="about" className="w-full p-6 md:px-12 md:py-20 text-center mt-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">What We Do</h2>
          <div className="relative p-8 md:p-12 bg-white rounded-lg border-2 border-black shadow-[8px_8px_0_#000] text-left grid md:grid-cols-3 gap-8">
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-blue-300 rounded-full opacity-40 z-0 transform rotate-45"></div>
            <div>
              <h3 className="font-bold text-xl mb-2">🚀 Project Development</h3>
              <p className="text-gray-600">We build real-world projects from scratch, giving members hands-on experience with modern technologies and team collaboration.</p>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-2">🎓 Skill Workshops</h3>
              <p className="text-gray-600">We host regular workshops on topics ranging from competitive programming to cloud computing and UI/UX design.</p>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-2">🤝 Community Events</h3>
              <p className="text-gray-600">From hackathons to guest lectures by industry experts, we focus on events that provide tangible value and networking opportunities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* == FACULTY SECTION (FULL WIDTH) == */}
      <section id="faculty" className="scroll-mt-20 w-full p-6 md:px-12 md:py-20 mt-16 relative z-10">
        <div className="max-w-7xl mx-auto relative">
          <div className="absolute -top-4 -left-4 w-16 h-16 bg-pink-300 rounded-full opacity-50 z-0 animate-sparkle-1"></div>
          
          <div 
            className="
              relative z-10 w-full p-8 md:p-12 bg-white rounded-lg border-2 border-black shadow-[8px_8px_0_#000] 
              flex flex-col md:flex-row items-center gap-8 md:gap-12
            "
          >
            <img
              src="/faculty.png"
              alt="Faculty Coordinator"
              className="
                w-32 h-32 md:w-48 md:h-48 rounded-lg border-2 border-black object-cover 
                flex-shrink-0
              "
            />
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-xl md:text-2xl font-bold mb-2">Faculty Coordinator</h2>
              <h3 className="text-2xl md:text-4xl font-extrabold mb-4 text-gray-900">Dr. Sachi Nandan Mohanty</h3>
              <p className="text-gray-600 mb-6 text-lg">
                Guiding and mentoring the Milestone Club since its inception with invaluable industry experience and academic excellence.
              </p>
              <a
                href="/faculty"
                className="inline-block px-6 py-3 rounded-md bg-[#ffeb3b] font-bold border-2 border-black shadow-[4px_4px_0_#000] hover:translate-x-1 hover:translate-y-1 transition"
              >
                More Details
              </a>
            </div>
          </div>
        </div>
      </section>
      
      {/* == TEAM SECTION (ALL TEAMS IN ONE CARD) == */}
      <section id="teams" className="scroll-mt-20 w-full p-6 md:px-12 md:py-20 text-center mt-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Our Teams</h2>
          {/* FIX: Main container card for all teams */}
          <div className="relative p-8 md:p-12 bg-white rounded-lg border-2 border-black shadow-[8px_8px_0_#000]">
            <div className="absolute -bottom-8 left-1/4 w-24 h-24 bg-purple-200 rounded-full opacity-30 z-0 animate-bounce-slow-1"></div>
            <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-green-200 rounded-full opacity-40 z-0 animate-sparkle-2"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              {[
                "Technical", "Event Management", "Social Media", "Admin",
                "Documentation", "Competitive Programming", "Project Team",
              ].map((team, i) => (
                <div
                  key={i}
                  className="relative group cursor-pointer"
                  onClick={() => (window.location.href = `/${team.toLowerCase().replace(/ /g, "-")}`)}
                >
                  <div
                    className="
                      absolute inset-0 bg-black rounded-lg
                      transform translate-x-[8px] translate-y-[8px] z-10 
                      transition-transform duration-200
                      group-hover:translate-x-[12px] group-hover:translate-y-[12px]
                    "
                  ></div>
                  <div
                    className="
                      relative transform bg-white rounded-lg border-2 border-black
                      transition-transform duration-200 z-20
                      group-hover:-translate-x-1 group-hover:-translate-y-1
                    "
                  >
                    <div className="p-2 border-b-2 border-black bg-[#ffeb3b] flex justify-between items-center">
                      <h3 className="text-lg font-bold text-left">{team} Team</h3>
                      {getTeamIcon(team)}
                    </div>
                    <div className="p-4 flex justify-between items-end">
                      <p className="text-gray-700 text-sm text-left">
                        We are {team.toLowerCase()} team. Want to know us more , click here 
                      </p>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 transition-opacity duration-200 opacity-0 group-hover:opacity-100"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* == PROJECTS SECTION (FULL WIDTH) == */}
      <section id="projects" className="scroll-mt-20 w-full p-6 md:px-12 md:py-20 text-center mt-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Upcoming Projects</h2>
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 p-8 md:p-12 bg-white rounded-lg border-2 border-black shadow-[8px_8px_0_#000]">
            <div className="absolute -top-4 left-1/2 w-16 h-16 bg-yellow-200 rounded-full opacity-50 z-0 animate-sparkle-3"></div>
            <div className="absolute -bottom-4 right-1/4 w-20 h-20 bg-pink-200 rounded-full opacity-40 z-0 transform -rotate-12 animate-pulse-slow-1"></div>

            {["Project Alpha", "Project Beta", "Project Gamma"].map((project, i) => (
              <div
                key={i}
                className="p-6 bg-white rounded-lg border-2 border-black shadow-[6px_6px_0_#000] hover:translate-x-1 hover:translate-y-1 transition"
              >
                <h3 className="font-bold mb-2 text-xl">{project}</h3>
                <p className="text-gray-700 text-base mb-4">
                  Short description of {project} and its goals.
                </p>
                <a
                  href="/projects"
                  className="inline-block px-4 py-2 rounded-md bg-[#ffeb3b] font-semibold border-2 border-black shadow-[3px_3px_0_#000] hover:translate-x-1 hover:translate-y-1 transition"
                >
                  View More
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* == FOOTER (FULL WIDTH) == */}
      <footer className="w-full border-t border-gray-300 mt-24 py-6 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-bold text-lg">Milestone Club</div>
          <div className="flex gap-6 text-base">
            <a href="#" className="hover:underline">Facebook</a>
            <a href="#" className="hover:underline">Instagram</a>
            <a href="#" className="hover:underline">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}