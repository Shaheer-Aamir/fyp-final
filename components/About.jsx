"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { TfiLayoutLineSolid } from "react-icons/tfi";
import { FaCheckCircle } from "react-icons/fa";
import CountUp from "react-countup";
import { VscSmiley } from "react-icons/vsc";
import { GoProjectRoadmap } from "react-icons/go";
import { CiTimer } from "react-icons/ci";
import { GrAchievement } from "react-icons/gr";
import Link from "next/link";
import { ImCross } from "react-icons/im"

const About = () => {
  const [inView, setInView] = useState(false);
  const [counterInView, setCounterInView] = useState(false);
  const sectionRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);

  const about = [
    { value: "🧠 Understands your dietary needs and cooking style" },
    { value: "🥦 Suggests recipes based on what’s in your fridge" },
    { value: "🕒 Gives you quick meals or detailed recipes — your choice" },
    { value: "📱 Works right from your phone, tablet, or desktop" },
    { value: "📝 Saves your favorite meals and learns your taste" },
    { value: "🔁 Recommends ingredient swaps and healthier options" },
    { value: "🌍 Helps reduce food waste by using what you already have" },
    { value: "📈 Tracks your food calories and nutrients" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          setCounterInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div id="about" className="w-full flex flex-col items-center justify-center pt-20 pb-20 md:pb-52 font-poppins bg-[var(--color-darkblue-black)] text-[var(--color-lightyellow)] relative">
      <div className="max-w-7xl mx-auto text-center w-full px-5 sm:px-16 md:px-20 lg:px-24 flex flex-col">
        <h2 className="text-4xl font-bold mb-4">About Yummy AI</h2>
        <p className="text-gray-200 text-lg mb-12">
          What makes <span className="text-[var(--color-lightyellow)]">Yummy AI</span> your perfect kitchen sidekick?
        </p>
      </div>

      <div ref={sectionRef} className={`grid lg:grid-cols-2 grid-rows-1 w-full px-8 sm:px-10 md:px-16 lg:px-24 mt-10 font-raleway transition-all duration-500`}>
        
        <div className="px-5 text-white pt-5 lg:pt-1">
          <h1>Yummy AI is your smart kitchen sidekick built to make cooking easier, healthier, and way more fun. Whether you're a uni student living off scraps or a health-conscious foodie, Yummy AI helps you whip up tasty meals using what you already have — no stress, no waste.</h1>
          <p className="mt-2">Here’s what Yummy AI can do for you:</p>
          <ul className="flex flex-col gap-2 mt-5">
            {about.map((opt, index) => (
              <span key={index} className="flex gap-2 items-center">
                 <li>{opt.value}</li>
              </span>
            ))}
          </ul>
          <p className="mt-4">Just tell Yummy AI what ingredients you’ve got lying around — even if it’s super random — and it’ll generate fire recipes in seconds. No more crying over expired spinach or Googling “what to do with 1 egg and ketchup.”</p>
          <p className="mt-2">From single dinners to full-week plans, Yummy AI creates meal schedules that actually fit your lifestyle. It considers your time, dietary goals, and taste buds to build a meal routine you’ll actually stick to — no boring repeats.</p>


        </div>
        <div className="flex flex-col text-white items-center lg:items-start">
          <Image src="/img/YummyAI_aboutImg.jpg" alt="about" height={500} width={700} className="rounded-3xl w-full" />
        </div>
      </div>

      

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Darkened Background */}
          <div
            className="fixed inset-0 bg-black opacity-50"
            onClick={() => setModalOpen(false)}
          ></div>
          {/* Modal Content */}
          <div className="bg-darkblue text-center rounded-2xl p-6 max-h-[90vh] z-10 max-w-[800px] w-full font-raleway flex flex-col gap-4 animate__animated animate__fadeInDown animate-delay-1s">
            <div className="flex justify-between">
              <h2 className="text-2xl font-bold mb-4 text-lightyellow">Why We Are The Ultimate Choice ?</h2>
              <button onClick={() => { setModalOpen(false) }}><ImCross color="#fff" /></button>
            </div>
            <div className="flex items-start overflow-y-scroll h-[400px]">
              <p className="mb-4 italic text-white text-[15px] font-medium leading-normal">
                "At Elite Verse, we pride ourselves on delivering results that go beyond average—we deliver at an elite level. Our expertise spans website development, personal branding, social media marketing, SEO, and UI-UX design. In today’s digital world, a strong online presence is crucial for success, and we are dedicated to helping you achieve just that.<br />
                Our team of highly skilled professionals is committed to creating websites that not only look stunning but also function seamlessly. We believe in the power of a well-crafted online presence, which is why we offer personalized branding strategies that resonate with your target audience. From engaging social media campaigns to effective SEO tactics, we ensure that your brand stands out. <br />
                At Elite Verse, we take a client-first approach. We listen, understand your unique needs, and provide solutions that are tailored specifically for you. Our UI-UX designs ensure a smooth and enjoyable experience that keeps visitors coming back. <br />
                We are not just a service provider; we are your partners in growth. Our goal is to see your business thrive, bringing the expertise, creativity, and dedication to make it happen. Trust us to elevate your digital presence with results that are truly elite.<br />
                Thank you for considering Elite Verse. We look forward to working with you and turning your vision into reality. Book a free consultation call with me today, and let’s start your journey to success."
              </p>
            </div>
            <hr />
            <div className="flex items-center justify-center">
            <Link
              href="https://calendly.com/shaheeraamir/free-consultation-call"
              onClick={() => setModalOpen(false)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-mainblue font-bold hover:bg-lightyellow transition-all text-white py-2 px-4 rounded-full w-[300px] text-center"
            >
              Book a Free Consultation Call
            </Link>

            </div>
          </div>
        </div>
      )}
    </div>


  );
};

export default About;
