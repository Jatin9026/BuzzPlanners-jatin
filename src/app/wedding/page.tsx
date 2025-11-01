"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { FaMapMarkerAlt, FaBars, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FiImage, FiSun, FiMoon } from "react-icons/fi";
import weddingData from "@/data/wedding-data.json";
import { WeddingData, TimeLeft, CountdownViewProps } from "./type";

const data: WeddingData = weddingData;

const WeddingLiveView: React.FC<{ data: WeddingData }> = ({ data }) => {
  return (
    <>
      {/* Navbar */}
      <nav style={{
        background: "rgba(239, 237, 223, 0.75)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        padding: "14px clamp(24px, 6vw, 48px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #DCD5C8",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 1000
      }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <Image src={data.images.logo} alt="Logo" width={120} height={40} priority style={{ height: "auto", width: "auto", maxHeight: "40px" }} />
        </div>
      </nav>

      {/* Hero */}
      <section id="home" style={{
        background: "var(--bg)",
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(48px, 8vw, 72px) 20px",
        textAlign: "center",
        paddingTop: "120px"
      }}>
        <div className="container" style={{ maxWidth: "880px", margin: "0 auto" }}>
            <div style={{ marginBottom: "30px" }}>
                <div style={{ width: "clamp(190px, 34vw, 240px)", height: "clamp(190px, 34vw, 240px)", borderRadius: "50%", margin: "0 auto", overflow: "hidden", position: "relative", boxShadow: "var(--shadow-2)" }}>
                    <Image src={data.images.profile} alt="Couple Illustration" fill sizes="(max-width: 768px) 40vw, 200px" style={{ objectFit: "cover", objectPosition: "center" }} priority />
                </div>
            </div>
            <h1 style={{ fontFamily: "'Itim', sans-serif", fontWeight: 400, fontSize: "clamp(2.8rem, 8vw, 4.5rem)", lineHeight: 1.15, letterSpacing: "0.5px", color: "#A37C53", marginBottom: "18px" }}>
                {data.couple.names}
            </h1>
            <p style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1rem, 2.5vw, 1.3rem)", color: "#5a4a3a", marginBottom: "22px", fontWeight: 400, letterSpacing: "0.4px" }}>
                {data.eventDetails.date}
            </p>
            <div style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1.05rem, 2.8vw, 1.35rem)", color: "#A37C53", marginBottom: "28px", fontWeight: 400, lineHeight: 1.5 }}>
                <div>{data.eventDetails.venueName},</div>
                <div>{data.eventDetails.location}</div>
            </div>
            <p style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1.4rem, 5vw, 1.7rem)", color: "var(--ink)", marginBottom: "36px", fontWeight: 400, lineHeight: 1.5 }}>
                {data.eventDetails.tagline}
            </p>

            <button style={{
                background: "#A37C53",
                color: "#fff",
                border: "none",
                borderRadius: "30px",
                padding: "14px 32px",
                fontFamily: "'Roboto', sans-serif",
                fontSize: "1.1rem",
                fontWeight: 600,
                cursor: "pointer",
                marginTop: "24px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
            }}>
                See Gallery
            </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#222222", color: "#ddd", padding: "clamp(64px, 10vw, 96px) 20px", textAlign: "center", width: "100vw", position: "relative", left: "50%", right: "50%", marginLeft: "-50vw", marginRight: "-50vw" }}>
        <div style={{ marginBottom: "20px" }}>
          <Image src={data.images.logo} alt="Logo" width={200} height={56} style={{ height: "auto", margin: 'auto' }} />
        </div>
        <div style={{ fontFamily: "'Roboto', sans-serif", color: "#ddd", marginBottom: "14px", fontSize: "1.5rem" }}>{data.eventDetails.date}</div>
        <div style={{ fontFamily: "'Roboto', sans-serif", color: "#aaa", fontSize: "1.1rem" }}>{data.footer.credits}</div>
      </footer>
    </>
  );
};



const WeddingCountdownView: React.FC<CountdownViewProps> = ({ timeLeft, data }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentSubImageIndex, setCurrentSubImageIndex] = useState(0);

  const venueGalleryItems = data.images.venueGallery;

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setCurrentSubImageIndex(0);
    setIsLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
  }, []);

  // Set the browser tab title to the couple's names
  useEffect(() => {
    try {
      if (data?.couple?.names) {
        document.title = data.couple.names;
      }
    } catch (err) {
      // ignore in non-browser environments
    }
  }, []);

  const showNextSubImage = useCallback(() => {
    const subImages = venueGalleryItems[currentImageIndex].subImages;
    setCurrentSubImageIndex((prevIndex) => (prevIndex + 1) % subImages.length);
  }, [currentImageIndex, venueGalleryItems]);

  const showPrevSubImage = useCallback(() => {
    const subImages = venueGalleryItems[currentImageIndex].subImages;
    setCurrentSubImageIndex((prevIndex) => (prevIndex - 1 + subImages.length) % subImages.length);
  }, [currentImageIndex, venueGalleryItems]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        showNextSubImage();
      } else if (event.key === 'ArrowLeft') {
        showPrevSubImage();
      } else if (event.key === 'Escape') {
        closeLightbox();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, showNextSubImage, showPrevSubImage, closeLightbox]);
 
  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#schedule", label: "Schedule" },
    { href: "#lookbook", label: "Lookbook" },
    { href: "#venue", label: "Venue" },
  ];

  const timerItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];
 
  const currentSubImages = venueGalleryItems[currentImageIndex]?.subImages;
  const lightboxImageSrc = currentSubImages?.[currentSubImageIndex];


  return (
    <>
      {/* Navbar */}
      <nav className="main-nav" style={{ 
        background: "rgba(239, 237, 223, 0.75)", 
        backdropFilter: "blur(10px)", 
        WebkitBackdropFilter: "blur(10px)", 
        padding: "14px clamp(24px, 6vw, 48px)", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "space-between", 
        borderBottom: "1px solid #DCD5C8", 
        position: "fixed",
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000 
      }} aria-label="Primary">
        <div style={{ display: "flex", alignItems: "center" }}>
          <Image src={data.images.logo} alt="Logo" width={120} height={40} priority style={{ height: "auto", width: "auto", maxHeight: "40px" }} />
        </div>
       
        <div className="desktop-nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} style={{ color: "#786D54", textDecoration: "none", fontSize: "clamp(0.95rem, 2vw, 1rem)", fontWeight: 500, padding: "6px 10px", borderRadius: "10px", transition: "color .2s ease, background-color .2s ease" }}>
              {link.label}
            </a>
          ))}
        </div>

        <button className="hamburger-menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu" aria-expanded={isMenuOpen}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      <div className={`mobile-nav-links ${isMenuOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)}>
            {link.label}
          </a>
        ))}
      </div>

      {/* Hero */}
      <section id="home" style={{ 
        background: "var(--bg)", 
        minHeight: "85vh", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        padding: "clamp(48px, 8vw, 72px) 20px", 
        textAlign: "center", 
        paddingTop: "120px" 
      }}>
        <div className="container" style={{ maxWidth: "880px", margin: "0 auto" }}>
          <div style={{ marginBottom: "30px" }}>
            <div style={{ width: "clamp(190px, 34vw, 240px)", height: "clamp(190px, 34vw, 240px)", borderRadius: "50%", margin: "0 auto", overflow: "hidden", position: "relative", boxShadow: "var(--shadow-2)" }}>
              <Image src={data.images.profile} alt="Couple Illustration" fill sizes="(max-width: 768px) 40vw, 200px" style={{ objectFit: "cover", objectPosition: "center" }} priority />
            </div>
          </div>
          <h1 style={{ fontFamily: "'Itim', sans-serif", fontWeight: 400, fontSize: "clamp(2.4rem, 4vw, 4.5rem)", lineHeight: 1.15, letterSpacing: "0.5px", color: "#A37C53", marginBottom: "18px" }}>
            {data.couple.names}
          </h1>
          <p style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1rem, 2.5vw, 1.3rem)", color: "#5a4a3a", marginBottom: "22px", fontWeight: 400, letterSpacing: "0.4px" }}>
            {data.eventDetails.date}
          </p>
          <div style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1.05rem, 2.8vw, 1.35rem)", color: "#A37C53", marginBottom: "28px", fontWeight: 400, lineHeight: 1.5 }}>
            <div>{data.eventDetails.venueName},</div>
            <div>{data.eventDetails.location}</div>
          </div>
          <p style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1.4rem, 5vw, 1.7rem)", color: "var(--ink)", marginBottom: "36px", fontWeight: 400, lineHeight: 1.5 }}>
            {data.eventDetails.tagline}
          </p>
         
          <div style={{ position: "relative", maxWidth: "560px", margin: "40px auto 0" }}>
            <div style={{ background: "var(--muted)", color: "#fff", padding: "10px 20px", borderRadius: "12px", fontFamily: "'Inria Sans', sans-serif", fontWeight: 600, position: "absolute", top: "-22px", left: "50%", transform: "translateX(-50%)", fontSize: "1.06rem", boxShadow: "0 4px 14px rgba(0,0,0,0.12)", whiteSpace: "nowrap", zIndex: 1 }}>
              {data.countdownLabels.top}
            </div>
            <div style={{ background: "var(--surface-2)", borderRadius: "20px", padding: "36px 18px 28px 18px", color: "white", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px", textAlign: "center", alignItems: "center", boxShadow: "var(--shadow-2)" }}>
              {timerItems.map((item, idx) => (
                <div key={idx}>
                  <div style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1.7rem, 4.5vw, 2.1rem)", fontWeight: 700, lineHeight: 1, textShadow: "0 2px 10px rgba(0,0,0,0.25)" }}>
                    {String(item.value).padStart(2, "0")}
                  </div>
                  <div style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(0.78rem, 2.2vw, 0.92rem)", color: "#d4d4d4", marginTop: "10px", textTransform: "uppercase" }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            background: "#F9F6EF",
            borderRadius: "var(--radius-lg)",
            padding: "clamp(40px, 8vw, 64px) clamp(32px, 6vw, 56px)",
            maxWidth: "1100px",
            width: "100%",
            boxShadow: "var(--shadow-1)",
            marginTop: "72px",
            marginInline: "auto",
            border: "1px solid #EAE6DA"
          }}>
            <h2 style={{
              fontFamily: "'Itim', sans-serif",
              fontSize: "clamp(1.35rem, 3.6vw, 1.85rem)",
              color: "#786D54",
              textAlign: "center",
              marginBottom: "12px",
              fontWeight: 400,
              letterSpacing: "1px"
            }}>
              {data.story.title}
            </h2>
            <div style={{
              fontFamily: "'Roboto', sans-serif",
              fontSize: "clamp(1.05rem, 2.2vw, 1.15rem)",
              lineHeight: 1.8,
              color: "#000",
              textAlign: "center",
              maxWidth: "70ch",
              margin: "0 auto"
            }}>
              {data.story.paragraphs.map((p, i) => (
                <p key={i} style={{ marginBottom: "24px" }}>{p}</p>
              ))}
              <p>{data.story.closing}</p>
            </div>
          </div>
        </div>
      </section>
     
      {/* Schedule */}
      <section id="schedule" style={{ background: "var(--bg-alt)" }}>
        <div className="container" style={{ maxWidth: "840px", margin: "0 auto",
            padding:"0px clamp(10px, 2vw, 130px)" }}>
            <h2 style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1.35rem, 3.6vw, 1.85rem)", color: "var(--brand)", marginBottom: "00px", fontWeight: 400, textAlign: "left" }}>
              Wedding Schedule
            </h2>
            <p style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1rem, 3vw, 1.2rem)", color: "var(--ink)", marginBottom: "20px", fontWeight: 400, textAlign: "left" }}>
              Two magical days in the mountains
            </p>
            {data.schedule.map((day, dayIdx) => (
            <div key={dayIdx}>
                <div style={{ background: "var(--muted)", color: "white", padding: "10px 24px", borderRadius: "22px", display: "inline-block", fontFamily: "'Roboto', sans-serif", fontSize: "clamp(0.9rem, 2vw, 0.96rem)", fontWeight: 600, marginBottom: "32px", boxShadow: "0 4px 14px rgba(0,0,0,0.15)" }}>
                  {day.dayTitle}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "18px" }}>
                {day.events.map((item, idx) => (
                    <div key={idx} className="schedule-item" style={{ background: "#F1D8BE42", borderRadius: "var(--radius)", padding: "18px clamp(18px, 4vw, 28px)", display: "flex", alignItems: "center", gap: "18px", minHeight: "112px", border: "2px solid #F1D8BE42", position: "relative" }}>
                      <div className="schedule-icon" style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#EAE6DA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden", position: "relative", boxShadow: "0 3px 10px rgba(0,0,0,0.08)", aspectRatio: "1 / 1" }}>
                          <Image src={data.images.scheduleIcon} alt="Mountain Icon" fill sizes="64px" style={{ objectFit: "cover" }} />
                      </div>
                     
                      <div className="schedule-content" style={{ flex: 1 }}>
                          <div className="schedule-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px" }}>
                              <h3 className="schedule-title" style={{ fontFamily: "'Roboto', sans-serif", fontSize: "clamp(1.08rem, 2.4vw, 1.28rem)", color: "var(--ink)", marginBottom: 0, fontWeight: 700, letterSpacing: "0.2px", textAlign: 'left' }}>
                                  {item.name}
                              </h3>
                           
                          </div>
                          <p className="schedule-subtitle" style={{ fontFamily: "'Roboto', sans-serif", fontSize: "clamp(0.6rem, 1.2vw, 1.4rem)", color: "var(--muted)", marginBottom: 10, fontWeight: 400, marginTop: '3px', textAlign: 'left' }}>
                            {item.subtitle}
                          </p>
                             <div className="schedule-time mobile-time" style={{ width: "60%", background: "#A37C533B", color: "#845B2F", padding: "9px 20px", borderRadius: "18px", fontFamily: "'Roboto', sans-serif", fontSize: "clamp(0.85rem, 1.8vw, 0.98rem)", fontWeight: 500, whiteSpace: "nowrap", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", flexShrink: 0 }}>
                                  {item.time}
                              </div>
                      </div>
                     
                      <div className="schedule-time desktop-time" style={{ background: "#A37C533B", color: "#845B2F", padding: "9px 20px", borderRadius: "18px", fontFamily: "'Roboto', sans-serif", fontSize: "clamp(0.85rem, 1.8vw, 0.2rem)", fontWeight: 500, whiteSpace: "nowrap", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", flexShrink: 0 }}>
                          {item.time}
                      </div>
                    </div>
                ))}
                </div>
            </div>
            ))}
        </div>
      </section>

      {/* Lookbook */}
      <section id="lookbook" style={{ background: "var(--bg)" }}>
        <div className="container" style={{ maxWidth: "960px", margin: "0 auto", 
            padding:"0px clamp(10px, 2vw, 130px)",}}>
          <h2 style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1.35rem, 3.6vw, 1.85rem)", color: "var(--brand)", marginBottom: "4px", fontWeight: 400 }}>
            {data.lookbook.title}
          </h2>
          <p style={{ fontFamily: "'Itim', sans-serif",fontSize: "clamp(1.4rem, 5vw, 1rem)", color: "var(--ink)", marginBottom: "25px", fontWeight: 400 }}>
            {data.lookbook.subtitle}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "clamp(18px, 4vw, 28px)" }}>
            {data.lookbook.themes.map((item, idx) => (
              <div key={idx} style={{ background: "white", borderRadius: "var(--radius)", border: "1px solid var(--line)", padding: "clamp(22px, 5vw, 34px)", boxShadow: "var(--shadow-1)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{
                  background: "var(--muted)",
                  color: "white",
                  padding: "8px 16px",
                  borderRadius: "18px",
                  display: "inline-block",
                  fontFamily: "'Roboto', sans-serif",
                  fontSize: "clamp(0.84rem, 1.8vw, 0.98rem)",
                  fontWeight: 600,
                  marginBottom: "20px",
                  boxShadow: "0 3px 8px rgba(0,0,0,0.08)",
                  alignSelf: 'flex-start'
                }}>
                  {item.tag}
                </div>
                <h3 style={{ fontFamily: "'Roboto', sans-serif", fontSize: "clamp(1.22rem, 3vw, 1.56rem)", color: "var(--ink)", marginBottom: "6px", fontWeight: 700 }}>
                  {item.event}
                </h3>
                <p style={{ fontFamily: "'Roboto', sans-serif", fontSize: "clamp(0.95rem, 2vw, 1.05rem)", color: "var(--muted)", marginBottom: "20px", fontWeight: 400 }}>
                  {item.subtitle}
                </p>
                <div style={{ borderTop: "2px dashed #786D54", paddingTop: "22px" }}>
                  {item.tips.map((tip, i) => (
                    <p key={i} style={{ fontFamily: "'Roboto', sans-serif", fontSize: "clamp(0.9rem, 2vw, 1rem)", color: "var(--ink)", marginBottom: "10px", lineHeight: 1.6 }}>
                      {tip}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Venue */}
      <section
        id="venue"
        style={{
          background: "var(--bg-alt)",
        }}
      >
        <div
          className="container"
          style={{
            maxWidth: "720px", 
            margin: "0 auto",
            textAlign: "center",
            padding:"0px clamp(10px, 2vw, 130px)"
          }}
        >
          <p
            className="venue-subtitle"
            style={{
              fontFamily: "'Itim', sans-serif",
              color: "black",
              marginBottom: "45px",
              fontWeight: 500,
              letterSpacing: "0.1px",
              maxWidth: "20ch",
              marginInline: "auto",
            }}
          >
            {data.venue.subtitle}
          </p>

          <div
            style={{
              background: "#fffefd",
              borderRadius: "var(--radius)",
              border: "1px solid var(--line)",
              padding: "clamp(20px, 6vw, 48px)",
              boxShadow: "var(--shadow-3)",
              position: "relative",
              marginTop: "36px",
            }}
          >
            <div
              className="venue-title-card"
              style={{
                background: "var(--surface)",
                color: "white",
                borderRadius: "12px",
                display: "inline-block",
                fontFamily: "'Itim', sans-serif",
                fontSize: "clamp(1.6rem, 3.6vw, 2.2rem)",
                fontWeight: 400,
                letterSpacing: "2px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
            >
              {data.venue.title}
            </div>

            <h2
              style={{
                fontFamily: "'Itim', sans-serif",
                fontSize: "clamp(1.5rem, 4.6vw, 2.5rem)",
                color: "var(--brand)",
                marginBottom: "6px",
                fontWeight: 400,
              }}
            >
              {data.venue.name}
            </h2>

            <p
              style={{
                fontFamily: "'Itim', sans-serif",
                fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
                color: "var(--ink)",
                marginBottom: "18px",
                fontWeight: 400,
              }}
            >
              {data.venue.location}
            </p>

            <a
              href={data.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(234, 230, 218, 0.6)",
                border: "1px solid var(--line)",
                borderRadius: "18px",
                padding: "8px 16px",
                fontFamily: "'Roboto', sans-serif",
                color: "#5D503C",
                textDecoration: "none",
                fontWeight: 500,
                marginBottom: "28px",
                fontSize: "clamp(0.85rem, 1.8vw, 0.95rem)",
                transition: "background-color .2s ease",
              }}
              aria-label="Open location in Google Maps"
            >
              <FaMapMarkerAlt /> See on Google Maps
            </a>

            <div
              className="venue-gallery"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "clamp(12px, 3vw, 20px)",
                marginBottom: "30px",
              }}
            >
              {venueGalleryItems.slice(0, 4).map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => openLightbox(idx)}
                  style={{
                    cursor: "pointer",
                    borderRadius: "12px",
                    overflow: "hidden",
                    position: "relative",
                    aspectRatio: "5 / 3",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.02)";
                    e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.08)";
                  }}
                >
                  <Image
                    src={item.thumbnail}
                    alt={`Venue Image ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 40vw, 240px"
                    style={{
                      objectFit: "cover",
                    }}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            <h3
              style={{
                fontFamily: "'Itim', sans-serif",
                fontSize: "clamp(1.1rem, 3.6vw, 1.85rem)",
                color: "var(--ink)",
                marginBottom: "40px",
                marginTop: "70px",
                fontWeight: 400,
              }}
            >
              {data.venue.specialFeaturesTitle}
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "16px",
              }}
            >
              {data.venue.features.map((detail, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "var(--card)",
                    borderRadius: "var(--radius)",
                    border: "1px solid var(--line)",
                    padding: "clamp(18px, 4vw, 28px)",
                    textAlign: "left",
                    boxShadow: "var(--shadow-1)",
                  }}
                >
                  <div
                    style={{
                      width: "55px",
                      height: "55px",
                      borderRadius: "50%",
                      background: "#EAE6DA",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "12px",
                    }}
                  >
                    <FiImage style={{ fontSize: "25px", color: "var(--muted)" }} />
                  </div>
                  <h4
                    style={{
                      fontFamily: "'Roboto', sans-serif",
                      fontSize: "clamp(1rem, 2vw, 1.2rem)",
                      color: "var(--ink)",
                      marginBottom: "2px",
                      fontWeight: 700,
                    }}
                  >
                    {detail.title}
                  </h4>
                  <p
                    style={{
                      fontFamily: "'Roboto', sans-serif",
                      fontSize: "clamp(0.88rem, 1.9vw, 0.98rem)",
                      color: "var(--muted)",
                      margin: 0,
                      lineHeight: 1.6,
                      fontWeight: 400,
                    }}
                  >
                    {detail.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* LIGHTBOX OVERLAY */}
        {isLightboxOpen && lightboxImageSrc && (
          <div className="lightbox-backdrop" onClick={closeLightbox}>
            <button className="lightbox-close" onClick={closeLightbox}>
              <FaTimes />
            </button>
            <button
              className="lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                showPrevSubImage();
              }}
            >
              <FaChevronLeft />
            </button>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <Image
                src={lightboxImageSrc}
                alt="Enlarged venue view"
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
            <button
              className="lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                showNextSubImage();
              }}
            >
              <FaChevronRight />
            </button>
          </div>
        )}
      </section>

      {/* Weather & Packing */}
      <section
        aria-labelledby="weather-packing-heading"
        style={{ background: "var(--bg)", padding: "clamp(56px, 8vw, 96px) 20px 0", display: "flex", justifyContent: "center" }}
      >
        <div style={{ maxWidth: "560px", width: "100%", textAlign: "center" }}>
          <h2 id="weather-packing-heading" style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1.4rem, 5vw, 1.7rem)", color: "black", marginBottom: "26px", fontWeight: 500 }}>
            {data.weather.title}
          </h2>
         
          <div style={{ background: "#F9f6ef", borderRadius: "var(--radius)", border: "1px solid var(--line)", padding: "clamp(30px, 7vw, 48px)", boxShadow: "var(--shadow-1)", marginBottom: "24px" }}>
            <div className="weather-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", gap: "18px" }}>
              <div style={{ textAlign: "center" }}>
                <FiSun style={{ fontSize: "40px", color: "var(--brand)", marginBottom: "12px", marginInline: "auto" }} />
                <div style={{ fontFamily: "'Roboto', sans-serif", fontWeight: 700, color: "#222", marginBottom: "6px", fontSize: "1.15rem" }}>
                  Day: {data.weather.day.temp}
                </div>
                <div style={{ fontFamily: "'Roboto', sans-serif", color: "var(--muted)", fontSize: "1.02rem" }}>
                  {data.weather.day.desc}
                </div>
              </div>
              <div style={{ textAlign: "center" }}>
                <FiMoon style={{ fontSize: "40px", color: "var(--brand)", marginBottom: "12px", marginInline: "auto" }} />
                <div style={{ fontFamily: "'Roboto', sans-serif", fontWeight: 700, color: "#222", marginBottom: "6px", fontSize: "1.15rem" }}>
                  Evening: {data.weather.evening.temp}
                </div>
                <div style={{ fontFamily: "'Roboto', sans-serif", color: "var(--muted)", fontSize: "1.02rem" }}>
                  {data.weather.evening.desc}
                </div>
              </div>
            </div>
          </div>
         
          <div style={{ background: "#F9f6ef", borderRadius: "var(--radius)", border: "1px solid var(--line)", padding: "22px 26px", fontSize: "clamp(1rem, 2.5vw, 1.12rem)", color: "var(--ink)", boxShadow: "var(--shadow-1)", fontFamily: "'Roboto', sans-serif", textAlign: "left", display: "flex", gap: "10px", marginBottom: "32px" }}>
            <strong style={{ color: "var(--brand)" }}>Tip:</strong>
            <span>{data.weather.tip}</span>
          </div>
         
          <div style={{ position: "relative", ["--band-img" as any]: "clamp(200px, 35vw, 280px)", ["--band-gap" as any]: "16px", paddingTop: "calc(var(--band-img) + var(--band-gap) + 28px)", marginTop: "24px" } as React.CSSProperties}>
              <div style={{ position: "absolute", top: 22, left: "50%", transform: "translateX(-50%)", width: "var(--band-img)", height: "var(--band-img)" }}>
                  <Image src={data.images.countdownBand} alt="Wedding band illustration" fill sizes="(max-width: 600px) 60vw, 280px" style={{ objectFit: "contain", display: "block" }} loading="lazy" />
              </div>
              <div style={{ position: "relative", width: "100%", margin: "0 auto", maxWidth: "560px" }}>
                  <div style={{ background: "var(--muted)", color: "#fff", padding: "10px 20px", borderRadius: "12px", fontFamily: "'Inria Sans', sans-serif", fontWeight: 600, fontStyle: "italic", position: "absolute", top: 0, left: "50%", transform: "translate(-50%, -50%)", fontSize: "1.06rem", boxShadow: "0 4px 14px rgba(0,0,0,0.12)", whiteSpace: "nowrap", zIndex: 2 }}>
                    {data.countdownLabels.bottom}
                  </div>
                  <div style={{ background: "var(--surface-2)", borderRadius: "20px", padding: "36px 18px 28px 18px", color: "white", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px", textAlign: "center", alignItems: "center", marginBottom: "40px", boxShadow: "var(--shadow-2)" }}>
                    {timerItems.map((item, idx) => (
                        <div key={idx}>
                          <div style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(1.7rem, 4.5vw, 2.1rem)", fontWeight: 700, lineHeight: 1, textShadow: "0 2px 10px rgba(0,0,0,0.25)" }}>
                              {String(item.value).padStart(2, "0")}
                          </div>
                          <div style={{ fontFamily: "'Itim', sans-serif", fontSize: "clamp(0.78rem, 2.2vw, 0.92rem)", color: "#d4d4d4", marginTop: "10px", textTransform: "uppercase" }}>
                              {item.label}
                          </div>
                        </div>
                    ))}
                  </div>
              </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#222222", color: "#ddd", padding: "clamp(64px, 10vw, 96px) 20px", textAlign: "center", width: "100vw", position: "relative", left: "50%", right: "50%", marginLeft: "-50vw", marginRight: "-50vw" }}>
        <div style={{ marginBottom: "20px" }}>
          <Image src={data.images.logo} alt="Logo" width={170} height={40} style={{ height: "auto", margin: 'auto' }} />
        </div>
        <div style={{ fontFamily: "'Roboto', sans-serif", color: "#ddd", marginBottom: "14px", fontSize: "1.5rem" }}>{data.eventDetails.date}</div>
        <div style={{ fontFamily: "'Roboto', sans-serif", color: "#aaa", fontSize: "1.1rem" }}>
          Designed By{' '}
          <a
            href={"https://example.com"}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#FFD400", textDecoration: "none" }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.textDecoration = "underline";
              el.style.textDecorationColor = "#FFD400";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.textDecoration = "none";
            }}
          >
            {data.footer.credits}
          </a>
        </div>
      </footer>
    </>
  );
};



export default function WeddingPage() {
  const [isWeddingTime, setIsWeddingTime] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date(data.eventDetails.targetDate).getTime();
    if (Date.now() >= targetDate) {
      setIsWeddingTime(true);
      return;
    }
    const interval = setInterval(() => {
      const now = Date.now();
      const difference = targetDate - now;
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setIsWeddingTime(true);
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div style={{ ["--bg" as any]: "#EFEDDF", "--bg-alt": "#f9f8f3", "--card": "#FFFCF9", "--ink": "#3d3d3d", "--muted": "#786D54", "--brand": "#A37C53", "--brand-2": "#b8926a", "--surface": "#3a3a3a", "--surface-2": "#2f2f2f", "--line": "#EAE6DA", "--radius": "24px", "--radius-lg": "28px", "--shadow-1": "0 4px 20px rgba(0,0,0,0.08)", "--shadow-2": "0 8px 30px rgba(0,0,0,0.20)", "--shadow-3": "0 8px 40px rgba(0,0,0,0.10)", fontFamily: "'Poppins', 'Lato', sans-serif", background: "var(--bg)", minHeight: "100vh", scrollBehavior: "smooth", overflowX: "hidden", position: 'relative' } as React.CSSProperties}>
        {isWeddingTime ? (
          <WeddingLiveView data={data} />
        ) : (
          <WeddingCountdownView timeLeft={timeLeft} data={data} />
        )}
      </div>
     
      <style jsx global>{`
        #venue, #schedule, #lookbook {
          padding: clamp(56px, 8vw, 96px) clamp(24px, 5vw, 40px);
        }

        .desktop-nav-links {
          display: none;
          gap: clamp(18px, 4vw, 40px);
          align-items: center;
        }

        .hamburger-menu-button {
          display: block;
          background: none;
          border: none;
          font-size: 24px;
          color: var(--muted);
          cursor: pointer;
          z-index: 1100;
        }
       
        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          background: rgba(249, 248, 243, 0.95);
          backdrop-filter: blur(10px);
          position: fixed;
          top: 68px;
          left: 0;
          width: 100%;
          padding: 24px 0;
          z-index: 999;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          transform: translateY(-150%);
          transition: transform 0.4s ease-in-out;
        }
        .mobile-nav-links.open {
          transform: translateY(0);
        }
        .mobile-nav-links a {
          color: var(--muted);
          text-decoration: none;
          font-size: 1.1rem;
          font-weight: 500;
          padding: 8px 16px;
        }

        .venue-gallery {
          grid-template-columns: repeat(2, 1fr);
        }

        .venue-title-card {
          position: relative;
          top: -75px;
          margin-bottom: -15px;
          padding: 12px 86px;
        }
        .desktop-time {
          display: none;
        }
   
        .venue-subtitle {
          font-size: clamp(1.2rem, 5vw, 1.3rem);
        }
     
        @media (min-width: 521px) {
          .desktop-time {
            display: block;
          }
          .mobile-time {
            display: none;
          }
        }

        @media (min-width: 769px) {
          #venue, #schedule, #lookbook {
            padding: clamp(48px, 8vw, 128px) clamp(32px, 6vw, 130px);
          }
          .desktop-nav-links {
            display: flex;
          }
          .hamburger-menu-button {
            display: none;
          }

          .venue-subtitle {
            font-size: clamp(1.4rem, 5vw, 1.7rem);
          }
          
          .venue-title-card {
            padding: 12px 115px;
          }
        }
       
        @media (max-width: 768px) {
          .venue-gallery { 
            grid-template-columns: repeat(2, 1fr);
            max-width: 100%;
            gap: 8px;
          }
        }

        @media (max-width: 520px) {
          .schedule-item { 
            align-items: flex-start !important; 
            gap: 14px !important; 
          }
          .schedule-header { 
            flex-direction: row !important; 
            align-items: flex-start !important; 
            gap: 8px !important; 
            margin-bottom: 6px; 
          }
          .schedule-time, .mobile-time {
            margin-top: 0 !important;
            padding: 5px 10px !important;
            font-size: 0.75rem !important;
          }
          .schedule-icon { 
            width: 50px !important; 
            height: 50px !important; 
            margin-top: 4px; 
          }
          .schedule-title { 
            font-size: 1.05rem !important; 
            line-height: 1.3; 
          }
          .schedule-subtitle { 
            font-size: 0.92rem !important; 
            line-height: 1.4; 
          }
          .weather-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .venue-title-card {
            top: -60px;
          }
        }

        .lightbox-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.85);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2000;
          cursor: pointer;
        }

        .lightbox-content {
          position: relative;
          width: 90vw;
          height: 85vh;
          max-width: 1200px;
          cursor: default;
        }

        .lightbox-close, .lightbox-prev, .lightbox-next {
          position: absolute;
          background: rgba(40, 40, 40, 0.7);
          color: white;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: background-color 0.2s ease;
          z-index: 2001;
        }
       
        .lightbox-close:hover, .lightbox-prev:hover, .lightbox-next:hover {
          background: rgba(0, 0, 0, 0.9);
        }

        .lightbox-close {
          top: 20px;
          right: 20px;
          width: 40px;
          height: 40px;
          font-size: 20px;
        }

        .lightbox-prev, .lightbox-next {
          top: 50%;
          transform: translateY(-50%);
          width: 44px;
          height: 44px;
          font-size: 22px;
        }

        .lightbox-prev {
          left: 20px;
        }

        .lightbox-next {
          right: 20px;
        }
      `}</style>
    </>
  );
}