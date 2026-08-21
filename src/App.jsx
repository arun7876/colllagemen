import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from '@studio-freight/lenis';
import DomeGallery from './DomeGallery';
import ImageTrail from './ImageTrail';


gsap.registerPlugin(ScrollTrigger);

function App() {
  const container = useRef();
  const videoRef = useRef();
  const videoRef2 = useRef();
  const [selectedThought, setSelectedThought] = useState(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => lenis.destroy();
  }, []);

  useGSAP(() => {
    // 1. OPENING SECTION
    // Blank white bg -> Text sweeps IN -> Text sweeps OUT -> 3 full screen images slide up
    const openingTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.s-opening',
        start: 'top top',
        end: '+=600%', // Massive scroll area to fit 3 distinct phases perfectly
        pin: true,
        scrub: 1
      }
    });

    openingTl.addLabel('p1')
      .fromTo('.intro-tag', { opacity: 0, y: -30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: 'power2.out' }, 'p1')
      .fromTo('.intro-char', { opacity: 0, y: 100 }, { opacity: 1, y: 0, stagger: 0.05, duration: 1.5, ease: 'back.out(1.7)' }, 'p1')
      .fromTo('.intro-sub', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out' }, 'p1+=0.5')
      .to('.trail-container', { opacity: 1, pointerEvents: 'auto', duration: 1.5 }, 'p1')
      .addLabel('p2', '+=0.5') // Wait a tiny beat before exiting
      .to('.intro-tag', { y: -30, opacity: 0, scale: 0.8, duration: 1.5, ease: 'power3.in' }, 'p2')
      .to('.intro-char', { y: -100, opacity: 0, scale: 2, stagger: 0.05, duration: 1.5, ease: 'power3.in' }, 'p2')
      .to('.intro-sub', { y: -50, opacity: 0, scale: 1.5, duration: 1.5, ease: 'power3.in' }, 'p2')
      .to('.trail-container', { opacity: 0, pointerEvents: 'none', scale: 0.8, duration: 1.5, ease: 'power3.in' }, 'p2')
      .fromTo('.fs-slide-1',
        { y: '100vh', x: '0vw', opacity: 1 },
        { y: '0vh', duration: 1.5, ease: 'power3.inOut' })
      .fromTo('.fs-note-1',
        { opacity: 0, x: -100 },
        { opacity: 1, x: 0, duration: 1, ease: 'power2.out' }, '-=0.5')

      .fromTo('.fs-slide-2',
        { x: '100vw', y: '0vh', opacity: 1 },
        { x: '0vw', duration: 1.5, ease: 'power3.inOut' })
      .fromTo('.fs-note-2',
        { opacity: 0, x: 100 },
        { opacity: 1, x: 0, duration: 1, ease: 'power2.out' }, '-=0.5')

      .fromTo('.fs-slide-3',
        { y: '-100vh', x: '0vw', opacity: 1 },
        { y: '0vh', duration: 1.5, ease: 'power3.inOut' })
      .fromTo('.fs-note-3',
        { opacity: 0, y: -50, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power2.out' }, '-=0.5');

    // 2. COLLAGE SECTION
    // Parallax movement - images move at different speeds
    const collageTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.s-collage',
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 1
      }
    });

    collageTl.fromTo('.c-item-1', { y: 600, rotation: -20 }, { y: -200, rotation: 10, ease: 'none' }, 0)
      .fromTo('.c-item-2', { y: 500, rotation: 30 }, { y: -100, rotation: -10, ease: 'none' }, 0)
      .fromTo('.c-item-3', { y: 700, rotation: 10 }, { y: -300, rotation: 5, ease: 'none' }, 0)
      .fromTo('.c-item-4', { y: 800, rotation: -15 }, { y: -250, rotation: 15, ease: 'none' }, 0)
      .fromTo('.c-item-5', { y: 600, rotation: 25 }, { y: -150, rotation: -5, ease: 'none' }, 0)
      .fromTo('.c-item-6', { y: 400, rotation: -30 }, { y: -100, rotation: 10, ease: 'none' }, 0)
      .fromTo('.c-item-7', { y: 650, rotation: 40 }, { y: -200, rotation: -15, ease: 'none' }, 0)
      .fromTo('.c-item-8', { y: 900, rotation: -5 }, { y: -350, rotation: 20, ease: 'none' }, 0)
      .fromTo('.c-item-9', { y: 550, rotation: 15 }, { y: -150, rotation: -10, ease: 'none' }, 0);


    // 3. VIDEO SECTION
    // Fade in text overlay
    gsap.fromTo('.vid-text',
      { opacity: 0, y: 50, filter: 'blur(10px)' },
      {
        opacity: 1, y: 0, filter: 'blur(0px)', duration: 1,
        scrollTrigger: {
          trigger: '.s-video',
          start: 'top 50%',
          end: 'center center',
          scrub: 1
        }
      }
    );
    // Video Autoplay using ScrollTrigger
    ScrollTrigger.create({
      trigger: '.s-video',
      start: 'top 80%',
      onEnter: () => videoRef.current?.play(),
      onLeaveBack: () => videoRef.current?.pause(),
    });

    // 3.5 SECOND VIDEO SECTION
    gsap.fromTo('.vid-text-2',
      { opacity: 0, y: 50, filter: 'blur(10px)' },
      {
        opacity: 1, y: 0, filter: 'blur(0px)', duration: 1,
        scrollTrigger: {
          trigger: '.s-video-2',
          start: 'top 50%',
          end: 'center center',
          scrub: 1
        }
      }
    );

    ScrollTrigger.create({
      trigger: '.s-video-2',
      start: 'top 80%',
      onEnter: () => videoRef2.current?.play(),
      onLeaveBack: () => videoRef2.current?.pause(),
    });

    // 3.8 THOUGHTS CARDS ANIMATION
    gsap.fromTo('.thought-card',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.s-thoughts',
          start: 'top 70%',
        }
      }
    );

    // 4. PEOPLE CARDS - replaced by DomeGallery

    // 5. MESSAGE SECTIONS
    // Text fades in with blur effect, each scroll reveals a new message
    const msgs = gsap.utils.toArray('.msg-text');
    const msgTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.s-messages',
        start: 'top top',
        end: `+=${msgs.length * 100}%`,
        pin: true,
        scrub: 1
      }
    });

    msgs.forEach((msg, i) => {
      // Fade & Unblur IN
      msgTl.fromTo(msg,
        { opacity: 0, filter: 'blur(20px)', scale: 1.1 },
        { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 1 }
      );
      // Wait / Hold
      msgTl.to(msg, { duration: 0.5 });
      // Fade & Blur OUT if not the last item
      if (i !== msgs.length - 1) {
        msgTl.to(msg, { opacity: 0, filter: 'blur(20px)', scale: 0.9, duration: 1 });
      }
    });

    // 6. THANK YOU SECTION
    gsap.fromTo('.ty-text',
      { opacity: 0, scale: 0.7, filter: 'blur(15px)', y: 50 },
      {
        opacity: 1, scale: 1, filter: 'blur(0px)', y: 0,
        scrollTrigger: {
          trigger: '.s-thankyou',
          start: 'top 75%',
          end: 'top 25%',
          scrub: 1
        }
      }
    );
    gsap.fromTo('.ty-sub',
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0,
        scrollTrigger: {
          trigger: '.s-thankyou',
          start: 'top 60%',
          end: 'top 30%',
          scrub: 1
        }
      }
    );

    // 7. CINEMATIC CREDITS SECTION
    gsap.fromTo('.credits-title',
      { opacity: 0, y: 40, scale: 0.9 },
      {
        opacity: 1, y: 0, scale: 1,
        scrollTrigger: {
          trigger: '.s-credits',
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1
        }
      }
    );
    gsap.fromTo('.credits-row',
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, stagger: 0.15,
        scrollTrigger: {
          trigger: '.s-credits',
          start: 'top 70%',
          end: 'top 20%',
          scrub: 1
        }
      }
    );

  }, { scope: container });

  const thoughts = [
    {
      id: 1, author: "Jerisha", text: `To be honest, I am very happy to be a part of this gang. I'm pretty sure that I'm going to miss you all a lot 😢. You guys are really amazing and the best, and I genuinely feel like I want to spend a lot more time with you guys. I never expected that I would become this close to someone in such a short period of time.

I'll never forget the Pondicherry trip, the movies we watched together, and the fun we had during the symposium time.

I wish this gang stays the same till the end. Nowadays, I’m not even attending classes; instead, I roam around and have fun with you guys, and it feels really good.

Everyone in this group is different in their own ways, but in the end, we are together, and that's a beautiful thing.

I have learned a lot from you guys—how to be serious about life, how to have fun, and how to behave, etc.

I actually have a lot in my mind, but I don’t know how to put it into words.This group truly feels like a family ✨️.I’m still wondering how I became part of this group 🤗.

Thank you for being such an amazing part of my life.No matter where life takes us, I’ll always cherish every laugh, every memory, and every moment we’ve shared together ❤️.` },
    {
      id: 2, author: "Friend 2", text: `I feel really comfortable with you guys… and that’s a good thing. I don’t hesitate to say anything in our gang. Whatever comes to my mind, I say it openly because you guys let me be myself without judging, and that means a lot to me.

But one small thing I feel is that sometimes our gang splits into duo groups—you know what I’m saying. Even I do that at times, but still, I always try to talk and share everything with you all.

That’s all 🙂` }
  ];

  return (
    <div ref={container}>

      {/* MOBILE WARNING OVERLAY */}
      <div className="mobile-warning-overlay">
        <div className="mobile-warning-card">
          <img src="/images/OIP.webp" alt="Hardworking Cat" className="mobile-warning-cat" />
          <h2 className="mobile-warning-title">Please open on a Laptop! 💻🐱</h2>
          <p className="mobile-warning-desc">
            I worked really hard to build this experience! Please view this website on a laptop or desktop computer for the full experience.
          </p>
        </div>
      </div>

      {/* 1. COMPLETELY NEW OPENING SEQUENCE */}
      <section className="s-opening">
        <div className="trail-container" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, opacity: 0, pointerEvents: 'none', transformOrigin: 'top center' }}>
          <ImageTrail
            items={[
              '/images/IMG_20260402_171944.jpg.webp',
              '/images/IMG_20260402_171334.jpg.webp',
              '/images/IMG_20260402_174631.jpg.webp',
              '/images/IMG_20260228_162025.jpg.webp',
              '/images/IMG_20260228_162421.jpg.webp',
              '/images/22784.jpg.webp',
              '/images/22700.jpg.webp',
              '/images/23201.jpg.webp'
            ]}
            variant={3}
          />
        </div>

        <div className="giant-text-container" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 30, textAlign: 'center', pointerEvents: 'none', width: '90vw' }}>
          <span className="intro-tag" style={{ 
            fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif",
            fontSize: "clamp(0.9rem, 2vw, 1.4rem)",
            fontWeight: 800,
            letterSpacing: "8px",
            textTransform: "uppercase",
            color: "#e5c158",
            marginBottom: "1.2rem",
            display: "block",
            textShadow: "0 0 20px rgba(229, 193, 88, 0.4)"
          }}>
            A CINEMATIC JOURNEY
          </span>
          <h1 className="giant-text" style={{ position: 'relative', top: 'auto', left: 'auto', transform: 'none', whiteSpace: 'normal', margin: 0 }}>
            {"DIFFERENT YEARS,".split('').map((char, index) => (
              <span key={`l1- ${index}`} className="intro-char" style={{ display: 'inline-block' }}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
            <br />
            {"ONE GANG".split('').map((char, index) => (
              <span key={`l2 - ${index}`} className="intro-char" style={{ display: 'inline-block' }}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>
          <p className="intro-sub" style={{ fontFamily: '"Dancing Script", cursive', fontSize: 'clamp(1.5rem, 4vw, 3rem)', color: '#333', fontWeight: 400, letterSpacing: '1px', marginTop: '1rem', textShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            Because the best memories are the ones we built together. ❤️
          </p>
        </div>

        {/* Full Screen Slide 1 */}
        <div className="fs-slide fs-slide-1">
          <img src="/images/page1.webp" alt="Full Screen 1" fetchpriority="high" decoding="async" />
          <div className="fs-note fs-note-1">
            <h2>Where It All Started</h2>
            <p>From awkward first days to becoming brothers & sisters for life.</p>
          </div>
        </div>

        {/* Full Screen Slide 2 */}
        <div className="fs-slide fs-slide-2">
          <img src="/images/2firstpage.webp" alt="Full Screen 2" fetchpriority="high" decoding="async" />
          <div className="fs-note fs-note-2">
            <h2>The Bond</h2>
            <p>Not just friends… we became a part of each other’s lives.</p>
          </div>
        </div>

        {/* Full Screen Slide 3 */}
        <div className="fs-slide fs-slide-3">
          <img src="/images/22784_1.webp" alt="Full Screen 3" fetchpriority="high" decoding="async" />
          <div className="fs-note fs-note-3">
            <h2>Roadtrip Madness</h2>
            <p>Cars full of chaos, bikes on the open road to Pondy, and memories strictly kept between us!</p>
          </div>
        </div>
      </section>

      {/* 2. PHOTO COLLAGE SCROLL SECTION */}
      <section className="s-collage">
        <div className="collage-container">
          <div className="collage-item c-item-1">
            <img src="/images/IMG_20260402_133812.webp?v=1" alt="Memory" />
          </div>
          <div className="collage-item c-item-2">
            <img src="/images/IMG_20260402_134334.webp?v=1" alt="Memory" />
          </div>
          <div className="collage-item c-item-3">
            <img src="/images/IMG_20260402_140600.webp?v=1" alt="Memory" />
          </div>
          <div className="collage-item c-item-4">
            <img src="/images/IMG_20260402_135429.webp?v=1" alt="Memory" />
          </div>
          <div className="collage-item c-item-5">
            <img src="/images/IMG_20260402_171944_1.jpg.webp?v=1" alt="Memory" />
          </div>
          <div className="collage-item c-item-6">
            <img src="/images/IMG_20260402_180240.jpg.webp?v=1" alt="Memory" />
          </div>
          <div className="collage-item c-item-7">
            <img src="/images/IMG_20260402_172443.jpg.webp?v=1" alt="Memory" />
          </div>
          <div className="collage-item c-item-8">
            <img src="/images/IMG_20260228_162025.jpg.webp?v=1" alt="Memory" />
          </div>
          <div className="collage-item c-item-9">
            <img src="/images/IMG_20260228_162421.jpg.webp?v=1" alt="Memory" />
          </div>
        </div>
      </section>

      {/* 3. VIDEO + IMAGE GALLERY SECTION */}
      <section className="s-video">
        <div className="vid-container">
          <video ref={videoRef} loop muted playsInline preload="auto">
            <source src="/video_20260402_171819.webm" type="video/webm" />
          </video>
        </div>
        <div className="vid-overlay">
          <h2 className="vid-text">Techblaze stress and everyday canteen madness, this gang is the one thing that never changes.</h2>
        </div>
      </section>

      {/* 3.5. SECOND VIDEO SECTION */}
      <section className="s-video s-video-2">
        <div className="vid-container">
          <video ref={videoRef2} loop muted playsInline preload="auto">
            <source src="/Video%20Project.webm" type="video/webm" />
          </video>
        </div>
        <div className="vid-overlay">
          <h2 className="vid-text vid-text-2">This is a place I'm happy with.<br />Friends like these... ❤️</h2>
        </div>
      </section>

      {/* 3.8. THOUGHTS SECTION */}
      <section className="s-thoughts">
        <h2 className="thoughts-title">Shared Emotions</h2>
        <div className="thoughts-grid">
          {thoughts.map((item) => (
            <div key={item.id} className="thought-card" onClick={() => setSelectedThought(item)}>
              <p className="thought-quote">"{item.text}"</p>
              <div className="thought-author">— {item.author}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL FOR THOUGHTS */}
      {selectedThought && (
        <div className="modal-overlay" onClick={() => setSelectedThought(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedThought(null)}>×</button>
            <div className="modal-quote">"{selectedThought.text}"</div>
            <div className="modal-author">— {selectedThought.author}</div>
          </div>
        </div>
      )}

      {/* 4. DOME GALLERY SECTION */}
      <section className="s-dome" style={{ width: '100vw', height: '100vh', padding: 0 }}>
        <DomeGallery
          images={[
            '/images/2firstpage.webp',
            '/images/page1.webp',
            '/images/22700.jpg.webp',
            '/images/22784.jpg.webp',
            '/images/22784_1.webp',
            '/images/23201.jpg.webp',
            '/images/IMG_20260228_162025.jpg.webp',
            '/images/IMG_20260228_162421.jpg.webp',
            '/images/IMG_20260402_133812.webp',
            '/images/IMG_20260402_134334.webp',
            '/images/IMG_20260402_135429.webp',
            '/images/IMG_20260402_140600.webp',
            '/images/IMG_20260402_171334.jpg.webp',
            '/images/IMG_20260402_171944.jpg.webp',
            '/images/IMG_20260402_171944_1.jpg.webp',
            '/images/IMG_20260402_172443.jpg.webp',
            '/images/IMG_20260402_174631.jpg.webp',
            '/images/IMG_20260402_180240.jpg.webp'
          ]}
          fit={0.8}
          minRadius={600}
          maxVerticalRotationDeg={0}
          segments={34}
          dragDampening={2}
          grayscale
        />
      </section>

      {/* 5. INDIVIDUAL MESSAGE SECTION */}
      <section className="s-messages">
        <div className="message-wrap msg-wrap-1">
          <h2 className="msg-text msg-text-1">"You were always there when I needed it most."</h2>
        </div>
        <div className="message-wrap msg-wrap-2">
          <h2 className="msg-text msg-text-2">"Even when we had nothing, we had a lot of fun."</h2>
        </div>
        <div className="message-wrap msg-wrap-3">
          <h2 className="msg-text msg-text-3">"Those midnight drives are core memories now."</h2>
        </div>
      </section>

      {/* 6. THANK YOU SECTION */}
      <section className="s-thankyou">
        <h2 className="ty-text">Thanks for everything ❤️</h2>
        <p className="ty-sub">For the laughs, the memories, and the journey ahead ✨</p>
      </section>

      {/* 7. CINEMATIC CREDITS SECTION */}
      <section className="s-credits">
        <div className="credits-avatar-container">
          <img src="/images/dog sute .png" alt="Executive Boss Dog" className="credits-dog-avatar" />
        </div>
        <h2 className="credits-title">PROJECT CREDITS</h2>
        <div className="credits-list">
          <div className="credits-row">
            <div className="credits-role">Developer & Lead Creator</div>
            <div className="credits-names">
              <span className="credits-name">ARUN</span>
            </div>
          </div>

          <div className="credits-row">
            <div className="credits-role">UI & Visual Designer</div>
            <div className="credits-names">
              <span className="credits-name">ARUN</span>
            </div>
          </div>

          <div className="credits-row">
            <div className="credits-role">Concept & Storytelling</div>
            <div className="credits-names">
              <span className="credits-name">ARUN</span>
            </div>
          </div>

          <div className="credits-row">
            <div className="credits-role">Special Thanks</div>
            <div className="credits-names">
              <span className="credits-name">TO ALL MY FRIENDS ❤️</span>
            </div>
          </div>
        </div>

        {/* Glowing Tech Stack Logos */}
        <div className="credits-tech-section">
          <h4 className="credits-tech-title">POWERED BY SOFTWARE & TECHNOLOGIES</h4>
          <div className="credits-tech-logos">
            <div className="tech-logo-badge tech-react">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tech-icon">
                <circle cx="12" cy="12" r="2"></circle>
                <ellipse cx="12" cy="12" rx="9" ry="3.5"></ellipse>
                <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)"></ellipse>
                <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)"></ellipse>
              </svg>
              <span>React JS</span>
            </div>

            <div className="tech-logo-badge tech-vite">
              <svg viewBox="0 0 24 24" fill="currentColor" className="tech-icon">
                <path d="M12 2L2 7l10 15 10-15-10-5z"/>
              </svg>
              <span>Vite</span>
            </div>

            <div className="tech-logo-badge tech-gsap">
              <svg viewBox="0 0 24 24" fill="currentColor" className="tech-icon">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              <span>GSAP Animations</span>
            </div>

            <div className="tech-logo-badge tech-three">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="tech-icon">
                <path d="M12 2L2 22h20L12 2zm0 6l5 10H7l5-10z"/>
              </svg>
              <span>Three.js (3D Dome)</span>
            </div>

            <div className="tech-logo-badge tech-lenis">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="tech-icon">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              <span>Lenis Scroll</span>
            </div>

            <div className="tech-logo-badge tech-canva">
              <svg viewBox="0 0 24 24" fill="currentColor" className="tech-icon">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm-1-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm4 7h-2v-4c0-.55-.45-1-1-1s-1 .45-1 1v4h-2v-6h2v1.1c.4-.65 1.14-1.1 2-1.1 1.66 0 3 1.34 3 3v3z"/>
              </svg>
              <span>Canva</span>
            </div>

            <div className="tech-logo-badge tech-vscode">
              <svg viewBox="0 0 24 24" fill="currentColor" className="tech-icon">
                <path d="M23.15 2.587l-16.5 14.787-4.22-3.826-1.93 1.09 5.34 5.378 17.68-16.719zm-16.92 6.786l16.14-7.373v19.006l-16.14-7.073z"/>
              </svg>
              <span>VS Code</span>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}

export default App;
