/* eslint-disable @next/next/no-img-element  */

'use client';

import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import Image from 'next/image';
import travellerImg from '../../public/images/traveller.png';
import { useExperience, type Experience } from '@/context/ExperienceContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const tabOptions: Experience[] = ['flights', 'events', 'hotels', 'trips', 'holiday'];

function getDealsFor(exp: Experience) {
  switch (exp) {
    case 'flights':
      return [
        { src: '/images/deal1.png', alt: 'Flight Offer 1', title: 'Domestic Flights', discount: '40% OFF' },
        { src: '/images/deal2.png', alt: 'Flight Offer 2', title: 'International Flights', discount: '25% OFF' },
        { src: '/images/stay1.png', alt: 'Flight Offer 3', title: 'Business Class', discount: '30% OFF' },
        { src: '/images/stay2.jpg', alt: 'Flight Offer 4', title: 'Premium Economy', discount: '20% OFF' },
      ];
    case 'hotels':
      return [
        { src: '/images/stay1.png', alt: 'Hotel Offer 1', title: 'Luxury Hotels', discount: '50% OFF' },
        { src: '/images/stay2.jpg', alt: 'Hotel Offer 2', title: 'Budget Hotels', discount: '35% OFF' },
        { src: '/images/stay3.jpg', alt: 'Hotel Offer 3', title: 'Resorts', discount: '45% OFF' },
        { src: '/images/stay4.jpg', alt: 'Hotel Offer 4', title: 'Boutique Hotels', discount: '40% OFF' },
      ];
    case 'holiday':
      return [
        { src: '/images/stay3.jpg', alt: 'Holiday Offer 1', title: 'Beach Holidays', discount: '60% OFF' },
        { src: '/images/stay4.jpg', alt: 'Holiday Offer 2', title: 'Mountain Getaways', discount: '45% OFF' },
        { src: '/images/stay5.jpg', alt: 'Holiday Offer 3', title: 'City Breaks', discount: '35% OFF' },
        { src: '/images/deal1.png', alt: 'Holiday Offer 4', title: 'Adventure Tours', discount: '50% OFF' },
      ];
    case 'trips':
      return [
        { src: '/images/stay5.jpg', alt: 'Trips Offer 1', title: 'Group Tours', discount: '40% OFF' },
        { src: '/images/stay2.jpg', alt: 'Trips Offer 2', title: 'Solo Travel', discount: '30% OFF' },
        { src: '/images/blog-dubai.jpg', alt: 'Trips Offer 3', title: 'Family Packages', discount: '55% OFF' },
        { src: '/images/blog-thailand.jpg', alt: 'Trips Offer 4', title: 'Honeymoon Packages', discount: '65% OFF' },
      ];
    case 'events':
    default:
      return [
        { src: '/images/blog-dubai.jpg', alt: 'Event Offer 1', title: 'Wedding Events', discount: '70% OFF' },
        { src: '/images/blog-thailand.jpg', alt: 'Event Offer 2', title: 'Corporate Events', discount: '45% OFF' },
        { src: '/images/blog-baku.jpg', alt: 'Event Offer 3', title: 'Birthday Parties', discount: '40% OFF' },
        { src: '/images/stay1.png', alt: 'Event Offer 4', title: 'Anniversary Celebrations', discount: '50% OFF' },
      ];
  }
}

export default function ExclusiveDeals() {
  const { active, setActive } = useExperience();
  const deals = getDealsFor(active);

  const [isMobile, setIsMobile] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Cards per page based on screen size
  const cardsPerPage = isMobile ? 1 : 2;
  const totalPages = Math.ceil(deals.length / cardsPerPage);

  useEffect(() => {
    function onResize() {
      setIsMobile(window.innerWidth <= 600);
    }
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Auto-slide for mobile
  useEffect(() => {
    if (!isMobile) return;
    const id = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % deals.length);
    }, 3000);
    return () => clearInterval(id);
  }, [isMobile, deals.length]);

  // Reset index when changing tabs
  useEffect(() => {
    setCurrentIndex(0);
  }, [active]);

  const handlePrevious = () => {
    if (isMobile) {
      setCurrentIndex((prev) => (prev > 0 ? prev - 1 : deals.length - 1));
    } else {
      setCurrentIndex((prev) => Math.max(0, prev - cardsPerPage));
    }
  };

  const handleNext = () => {
    if (isMobile) {
      setCurrentIndex((prev) => (prev + 1) % deals.length);
    } else {
      setCurrentIndex((prev) => Math.min(deals.length - cardsPerPage, prev + cardsPerPage));
    }
  };

  // Get current deals to display
  const getCurrentDeals = () => {
    if (isMobile) {
      return [deals[currentIndex]];
    } else {
      return deals.slice(currentIndex, currentIndex + cardsPerPage);
    }
  };

  return (
    <>
      <section className="px-2 px-md-5">
        <Container>
          <Row className="mb-4 mt-5">
            <Col>
              <h2 className="fw-bold text-center">Exclusive Deals</h2>
            </Col>
          </Row>

          <Row className="align-items-stretch">
            {/* Left Image Column: show on desktop */}
            <Col md={4} className="mb-4 mb-md-0 traveller-col d-none d-md-block">
              <div className="traveller-wrap">
                <Image
                  src={travellerImg}
                  alt="Traveller"
                  className="exclusive-hero-img"
                  fill
                  priority
                />
              </div>
            </Col>

            <Col xs={12} md={8} className="deals-content-col">
              {/* Tabs: single-line horizontally scrollable */}
              <div className="exclusive-tabs mb-4">
                {tabOptions.map((tab) => (
                  <Button
                    key={tab}
                    variant={active === tab ? 'success' : 'light'}
                    className={`exclusive-category rounded-pill px-4 py-1 fw-medium text-capitalize ${active === tab ? 'custom-active-btn' : 'text-muted'}`}
                    onClick={() => setActive(tab)}
                  >
                    {tab}
                  </Button>
                ))}
              </div>

              {/* Desktop: two-up grid with navigation */}
              <div className="deals-container d-none d-md-block position-relative">
                <Row className="mb-4 g-4">
                  {getCurrentDeals().map((deal, index) => (
                    <Col md={6} key={currentIndex + index}>
                      <div className="deal-card position-relative">
                        <Image 
                          src={deal.src} 
                          alt={deal.alt} 
                          className="img-fluid rounded-4 deal-image" 
                          width={500} 
                          height={200} 
                          style={{ borderRadius: '12px', width: '100%', height: '200px', objectFit: 'cover' }} 
                        />
                        <div className="deal-overlay position-absolute bottom-0 start-0 end-0 p-3 text-white">
                          <div className="deal-badge bg-danger text-white px-2 py-1 rounded mb-2 fw-bold" style={{ fontSize: '0.8rem', display: 'inline-block' }}>
                            {deal.discount}
                          </div>
                          <h6 className="fw-bold mb-0">{deal.title}</h6>
                        </div>
                      </div>
                    </Col>
                  ))}
                </Row>
                
                {/* Side Navigation Chevrons - Desktop Only */}
                <button
                  className="nav-chevron nav-chevron-left"
                  onClick={handlePrevious}
                  disabled={currentIndex === 0}
                >
                  <ChevronLeft size={36} strokeWidth={3} />
                </button>
                <button
                  className="nav-chevron nav-chevron-right"
                  onClick={handleNext}
                  disabled={currentIndex >= deals.length - cardsPerPage}
                >
                  <ChevronRight size={36} strokeWidth={3} />
                </button>
              </div>

              {/* Mobile: single-card slider with navigation */}
              <div className="deals-slider-mobile d-block d-md-none">
                <div className="deal-card position-relative mb-3">
                  <img 
                    src={deals[currentIndex].src} 
                    alt={deals[currentIndex].alt} 
                    className="w-100 rounded-4" 
                    style={{ height: '200px', objectFit: 'cover', objectPosition: 'center', display: 'block' }} 
                  />
                </div>
                
                {/* Dots indicator */}
                <div className="d-flex justify-content-center gap-2 mb-3">
                  {deals.map((_, index) => (
                    <div
                      key={index}
                      className={`rounded-circle ${index === currentIndex ? 'bg-success' : 'bg-secondary'}`}
                      style={{ width: '8px', height: '8px', cursor: 'pointer' }}
                      onClick={() => setCurrentIndex(index)}
                    />
                  ))}
                </div>
              </div>

              <div>
                <Button variant="success" className="px-5 py-2 mb-4 fw-bold rounded-pill" style={{ backgroundColor: 'rgb(20, 161, 95)', borderColor: 'rgb(20, 161, 95)' }}>
                  See offers
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <style jsx>{`
        /* make traveller image fill the left column on desktop */
        .traveller-col { 
          padding: 0;
          padding-right: 20px;
        }
        .traveller-wrap {
          width: 100%;
          height: 100%;
          border-radius: 12px;
          overflow: hidden;
          position: relative;
        }
        /* Style the traveller image */
        :global(.exclusive-hero-img) {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          border-radius: 12px !important;
        }

        .exclusive-tabs {
          display: flex;
          gap: 0.75rem;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          padding-bottom: 0.25rem;
          white-space: nowrap;

          /* hide horizontal scrollbar while keeping scroll behavior */
          -ms-overflow-style: none; /* IE/Edge */
          scrollbar-width: none; /* Firefox */
        }
        .exclusive-tabs::-webkit-scrollbar { display: none; } /* Safari/Chrome */

        .exclusive-category { flex: 0 0 auto; white-space: nowrap; }

        .deals-content-col {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }

        /* Deal card styles */
        .deal-card {
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.2s ease;
          height: 200px;
        }
        
        .deal-card:hover {
          transform: translateY(-4px);
        }

        .deal-overlay {
          background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, transparent 100%);
          border-radius: 0 0 12px 12px;
        }

        .deal-badge {
          font-size: 0.8rem;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .deals-container {
          flex: 1;
        }

        /* Side Navigation Chevrons - positioned relative to deals container */
        .nav-chevron {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #2222227a;
          cursor: pointer;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          z-index: 10;
        }

        .nav-chevron:hover {
          color: #000;
          transform: translateY(-50%) scale(1.2);
        }

        .nav-chevron:disabled {
          cursor: not-allowed;
          color: #ddd;
          transform: translateY(-50%);
        }

        .nav-chevron-left {
          left: -60px;
        }

        .nav-chevron-right {
          right: -60px;
        }

        @media (max-width: 600px) {
          /* hero removed via conditional render for mobile */
          .traveller-col { display: none; }
          .deals-content-col {
            min-height: auto;
          }
          
          .deal-card {
            margin-bottom: 1rem;
            height: 200px;
          }

          .nav-chevron {
            display: none !important;
          }
        }

        :global(.custom-active-btn) {
          background-color: #c2e9d7 !important;
          color: rgb(20, 124, 43) !important;
          border-color: #c2e9d7 !important;
        }

        .deal-image-container { width: 100%; height: 200px; overflow: hidden; border-radius: 12px; }
        :global(.deal-image) { width: 100% !important; height: 200px !important; object-fit: cover !important; border-radius: 12px !important; }
      `}</style>
    </>
  );
}
