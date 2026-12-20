"use client"; // Make this a 'client component' (gets executed on client side) instead of on the server natively (server component)

import Image from "next/image";
import Tab from "./components/Tab";
import ScotchedPhoto from "./components/ScotchedPhoto";
import StickerLabel from "./components/StickerLabel";

import AboutSection from "./components/sections/AboutSection";
import SkillsSection from "./components/sections/SkillsSection";
import ActivitySection from "./components/sections/ActivitySection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ContactSection from "./components/sections/ContactSection";
import TiltScreenModal from "./components/TiltScreenModal";

import { useState, useEffect, useRef } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const CERTIFICATES = [
  {
    src: `${basePath}/azure_administrator_badge.png`,
    alt: "Microsoft Certified: Azure Administrator Associate",
    link: "https://learn.microsoft.com/en-gb/users/prakritimandal-1385/credentials/9432e92eaf7242a2",
  },
  {
    src: `${basePath}/professional-cloud-architect-certification.png`,
    alt: "Google Cloud Certified: Professional Cloud Architect",
    link: "https://www.credly.com/earner/earned/badge/b9c427b4-8093-4bdc-90e5-930142324b1c",
  },
  {
    src: `${basePath}/kubernetes-cka-color.png`,
    alt: "Certified Kubernetes Administrator (CKA)",
    link: "https://www.credly.com/badges/69fd2f7e-3c2e-46a9-a47f-d6b875f07774/linked_in_profile",
  },
  // Add future certifications here:
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [animationClass, setAnimationClass] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const folderContainerRef = useRef<HTMLDivElement>(null);

  const handleTabClick = (tabName: string) => {
    if (isAnimating) return;
    setIsAnimating(true);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    if (activeTab === tabName) {
      setAnimationClass("animate-put-back");
        setTimeout(() => {
          setActiveTab(null);
        }, 800);
    } else {
      if (activeTab) {
        setAnimationClass("animate-put-back");
        setTimeout(() => {
          setActiveTab(tabName);
          setAnimationClass("animate-pull-over");
        }, 800);
      } else {
        setActiveTab(tabName);
        setAnimationClass("animate-pull-over");
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isAnimating) {
        return;
      }
      if (
        folderContainerRef.current &&
        !folderContainerRef.current.contains(event.target as Node)
      ) {
        if (activeTab) {
          setIsAnimating(true);
          setAnimationClass("animate-put-back");
          setTimeout(() => {
            setActiveTab(null);
          }, 800);
        }
      }
    };

    if (activeTab) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeTab, isAnimating]);

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => setIsAnimating(false), 800);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  return (
    // The screen is the positioning context for our centered div.
    <div className="relative h-screen bg-gradient-to-br from-indigo-50 via-slate-100 to-rose-50">
      <TiltScreenModal />
      <div
        ref={folderContainerRef}
        className="absolute top-0 bottom-0 left-0 right-0 m-auto w-[80vw] h-[60vw] max-w-[106.67vh] max-h-[80vh] z-100">
        {/* Tabs over the folder */}
        <nav className="absolute w-2/3 h-1/6 right-0 z-20 -translate-y-2/3 lg:-translate-y-1/2">
          <ul className="flex w-full h-full gap-x-1 overflow-x-auto scrollbar-none flex-nowrap">
            <Tab bgColor="bg-sky-500 hover:bg-sky-600 text-white" text="About" onClick={() => handleTabClick("About")} />
            <Tab bgColor="bg-indigo-500 hover:bg-indigo-600 text-white" text="Skills" onClick={() => handleTabClick("Skills")} />
            <Tab bgColor="bg-violet-500 hover:bg-violet-600 text-white" text="Activity" onClick={() => handleTabClick("Activity")} />
            <Tab bgColor="bg-rose-500 hover:bg-rose-600 text-white" text="Projects" onClick={() => handleTabClick("Projects")} />
            <Tab bgColor="bg-amber-500 hover:bg-amber-600 text-stone-900" text="Contact" onClick={() => handleTabClick("Contact")} />
          </ul>
        </nav>

        {/* Back of the folder */}
        <div className="absolute inset-0 z-10 origin-bottom skew-x-3 w-full rounded-lg bg-teal-800 border border-teal-700/30 p-4 mt-1 shadow-lg"></div>

        {/* Document Inside of the folder */}
        <div
          ref={scrollContainerRef}
          className={`absolute inset-x-0 bottom-0 top-6 z-20 w-full rounded-b-lg bg-lined-paper p-4 shadow-lg text-black overflow-y-auto ${animationClass}`}>
          {activeTab === "About" && <AboutSection />}
          {activeTab === "Skills" && <SkillsSection />}
          {activeTab === "Activity" && <ActivitySection />}
          {activeTab === "Projects" && <ProjectsSection />}
          {activeTab === "Contact" && <ContactSection />}
        </div>
        {/* Front of the folder */}
        <div className="absolute inset-0 z-40 origin-bottom -skew-x-3 w-full rounded-lg bg-teal-900 border-2 border-teal-850 p-4 shadow-lg">
          <StickerLabel text="Prakriti's Portfolio" containerClassName=" -rotate-9 translate-y-1/4 hover:scale-110 hover:-rotate-3 transition-all duration-300 cursor-default" />

          <ScotchedPhoto
            image={{ src: `${basePath}/prakriti_workspace.png`, width: 300, height: 300, alt: "Prakriti's Workspace" }}
            containerClassName=" w-[45%] translate-y-[38%] translate-x-[78%] skew-x-3 rotate-12 z-20 hover:scale-105 transition-all duration-300"
          />

          {/* Certificate Badges (Straight & easily expandable) */}
          <div className="absolute left-6 bottom-6 flex flex-wrap gap-3.5 max-w-[45%] z-50">
            {CERTIFICATES.map((cert, index) => (
              <a
                key={index}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                title={`Verify: ${cert.alt}`}
                className="hover:scale-110 transition-transform duration-200 block">
                <Image
                  src={cert.src}
                  width={65}
                  height={65}
                  alt={cert.alt}
                  className="w-[65px] h-[65px] object-contain cursor-pointer"
                />
              </a>
            ))}
          </div>
        </div>
        <p className={`absolute -bottom-10 left-0 right-0 text-center text-slate-600 transition-opacity duration-500 ${activeTab ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
          Prakriti Mandal {new Date().getFullYear()} -&nbsp;
          <a
            href="https://www.linkedin.com/in/prakriti-mandal-030239239/"
            className="text-teal-700 hover:underline"
            target="_blank"
            rel="noopener noreferrer">
            LinkedIn
          </a>
          &nbsp;-&nbsp;
          <a
            href="https://github.com/prakrit55"
            className="text-teal-700 hover:underline"
            target="_blank"
            rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </div>
    </div>
  );
}
