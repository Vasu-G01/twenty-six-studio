import React, { useEffect, useRef, useState } from 'react'
import Canvas from './Canvas'
import data from './data'
import LocomotiveScroll from 'locomotive-scroll';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const App = () => {
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]
  const [showCanvas, setShowCanvas] = useState(false);
  const headingref = useRef(null);
  const growingRef = useRef(null);

  useEffect(() => {
  const locomotiveScroll = new LocomotiveScroll();
  },[]);
    useEffect(() => {
    const handleClick = (e) => {
      setShowCanvas((prevShowCanvas) => {
        if (!prevShowCanvas) {
          gsap.set(growingRef.current, {
            top: e.clientY,
            left: e.clientX,
          });

          gsap.to("body", {
            color: "#000",
            backgroundColor: "#fd2c2a",
            duration: 1.2,
            ease: "power2.inOut",
          });

          gsap.to(growingRef.current, {
            scale: 1000,
            duration: 2,
            ease: "power2.inOut",
            onComplete: () => {
              gsap.set(growingRef.current, {
                scale: 0,
                clearProps: "all",
              });
            },
          });
        } else {
          gsap.to("body", {
            color: "#000",
            backgroundColor: "#fff",
            duration: 1.7,
            ease: "power2.inOut",
          });
        }

        return !prevShowCanvas;
      });
    };

    const headingElement = headingref.current;
    headingElement.addEventListener("click", handleClick);

    return () => headingElement.removeEventListener("click", handleClick);
  }, []); 

  return (
    <>
      <span ref={growingRef} className='growing fixed top-[-20px] left-[-20px] w-5 h-5 block rounded-full'></span>
      <div className="relative w-full min-h-screen" >
        {showCanvas && data[0].map((canvadets, index) => (
          <Canvas key={index} details={canvadets} />
        ))}
        <div className='w-full min-h-screen'>
          <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 2rem', top: 0, zIndex: 10 }}>
            <div className='font-semibold'>twentysixstudios</div>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginLeft: 'auto' }}>
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} style={{ textDecoration: 'none' }}>
                  {link.name}
                </a>
              ))}
            </div>
          </nav>
          <div className='mt-10 textContainer w-full px-[20%]'>
            <div className='text w-[80%]'>
              <h3 className='text-2xl leading-[1.5]'>At Twentysixstudio, we build digital assets and immersive experiences for purposeful brands.</h3>
              <p className='text-md w-[90%] mt-6 font-regular'>We're a boutique production studio focused on design, animation, and technology, constantly rethinking what digital craft can do for present-day ads and campaigns.</p>
              <p className='text-md mt-10'>Scroll</p>
            </div>
          </div>
          <div className='w-full bottom-0 left-0 mt-20'>
            <h1
            ref={headingref} 
            className='text-[6rem] lg:text-[10rem] tracking-tight font-normal leading-none cursor-pointer mt-10 left-0 max-w-full'>Twenty<br className='lg:hidden' />Six<br className='lg:hidden' />Studio</h1>
          </div>
        </div>
      </div>
      <div id='about' className='about relative overflow-hidden w-full min-h-screen px-[10%] py-24'>
        {showCanvas && data[1].map((canvadets, index) => (
          <Canvas key={index} details={canvadets} />
        ))}
        <div className='relative max-w-5xl mx-auto min-h-[calc(100vh-6rem)] flex flex-col justify-between'>
          <div className='grid md:grid-cols-[1.2fr_0.8fr] gap-16 items-start'>
            <div>
              <h2 className='text-4xl md:text-5xl font-semibold mb-4'>About the studio</h2>
              <p className='text-lg leading-8 '>TwentySixStudio is a multidisciplinary creative studio shaping digital experiences for brands that care about detail, narrative, and impact. We blend strategy, motion, and immersive design to turn bold ideas into memorable online worlds.</p>
            </div>
            <div className='mt-15 text-md leading-8 '>
              <p>We partner with founders, agencies, and culture-driven brands to craft campaigns, product stories, and visual systems that feel modern, human, and unforgettable.</p>
            </div>
          </div>
        </div>

          <footer className='border-t border-zinc-900 pt-8 mt-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-6'>
            <div className='flex gap-6 text-sm font-medium'>
              <a href='https://instagram.com' target='_blank' rel='noreferrer' className='hover:underline'>Instagram</a>
              <a href='https://linkedin.com' target='_blank' rel='noreferrer' className='hover:underline'>LinkedIn</a>
            </div>
            <div className='text-sm'>© 2026 TwentySixStudio</div>
          </footer>
        </div>
    </>
  )
}

export default App
