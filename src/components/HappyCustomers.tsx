/* eslint-disable @next/next/no-img-element  */

'use client';

import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import Image from 'next/image';

export default function HappyCustomers() {
  const testimonials = [
    {
      id: 1,
      name: "Vijay Mahana and family",
      location: "Thailand",
      tripType: "Thailand Trip",
      date: "20 Jun 2025",
      review: "Our family trip to Thailand was absolutely amazing, all thanks to Buzz Planners! The 3 days, 2 nights customized package was perfectly planned, smooth, and hassle-free. Every detail was taken care of with personal attention. We're fully satisfied and truly grateful. Thank you so much, Buzz Planners!",
      images: ['/images/blog-thailand.jpg', '/images/blog-thailand.jpg', '/images/blog-thailand.jpg'],
      rating: 5
    },
    {
      id: 2,
      name: "Priya Sharma and friends",
      location: "Dubai",
      tripType: "Dubai Adventure",
      date: "15 May 2025",
      review: "Buzz Planners made our Dubai trip unforgettable! From the Burj Khalifa visit to the desert safari, everything was perfectly organized. The team's attention to detail and 24/7 support made us feel completely taken care of. Highly recommend for anyone planning a Dubai vacation!",
      images: ['/images/blog-dubai.jpg', '/images/blog-dubai.jpg', '/images/blog-dubai.jpg'],
      rating: 5
    },
    {
      id: 3,
      name: "Rajesh Kumar family",
      location: "Baku",
      tripType: "Baku Explorer",
      date: "10 Apr 2025",
      review: "Amazing experience with Buzz Planners for our Baku trip! The city tour, cultural experiences, and accommodation were all top-notch. The team understood our preferences perfectly and delivered exactly what we wanted. Will definitely book with them again!",
      images: ['/images/blog-baku.jpg', '/images/blog-baku.jpg', '/images/blog-baku.jpg'],
      rating: 5
    },
    {
      id: 4,
      name: "Anita Patel couple",
      location: "Thailand",
      tripType: "Honeymoon Package",
      date: "25 Mar 2025",
      review: "Our honeymoon in Thailand was a dream come true, thanks to Buzz Planners! Every moment was magical - from romantic beach dinners to exciting island hopping. The personalized itinerary and seamless arrangements made it the perfect start to our married life!",
      images: ['/images/blog-thailand.jpg', '/images/blog-thailand.jpg', '/images/blog-thailand.jpg'],
      rating: 5
    }
  ];

  const [isMobile, setIsMobile] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  
  const cardsPerPage = isMobile ? 1 : 2;
  const totalPages = Math.ceil(testimonials.length / cardsPerPage);

  useEffect(() => {
    function onResize() {
      const wasMobile = isMobile;
      const nowMobile = window.innerWidth <= 600;
      setIsMobile(nowMobile);
      
      // Reset page when switching between mobile/desktop
      if (wasMobile !== nowMobile) {
        setCurrentPage(0);
      }
    }
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile) return;
    const id = setInterval(() => {
      setSlideIndex((i) => (i + 1) % 3);
    }, 3000);
    return () => clearInterval(id);
  }, [isMobile]);

  // Get current testimonials for the page
  const currentTestimonials = testimonials.slice(
    currentPage * cardsPerPage,
    (currentPage + 1) * cardsPerPage
  );

  const handlePrevious = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : prev));
  };

  const renderTestimonialCard = (testimonial: typeof testimonials[0]) => {
    const currentImage = testimonial.images[slideIndex % testimonial.images.length] || testimonial.images[0];

    return (
      <Col md={6} xs={12} key={testimonial.id} className="mb-4">
        <Card className="p-4 border-0 rounded-4 h-100" style={{ backgroundColor: '#DDEFF7' }}>
          <Row className="align-items-start gy-3">
            {/* Left - Images */}
            <Col md={5}>
              {isMobile ? (
                // Mobile: single-image slider
                <div style={{ width: '100%', overflow: 'hidden', borderRadius: 12 }}>
                  <img
                    src={currentImage}
                    alt="Customer trip"
                    style={{
                      width: '100%',
                      height: 160,
                      objectFit: 'cover',
                      objectPosition: 'center',
                      display: 'block',
                      borderRadius: 12,
                    }}
                  />
                </div>
              ) : (
                <>
                  <div style={{ width: '100%', height: 120, overflow: 'hidden', borderRadius: 10 }}>
                    <Image
                      src={testimonial.images[0]}
                      alt="Main trip"
                      width={200}
                      height={120}
                      style={{ borderRadius: '12px', objectFit: 'cover', width: '100%' }}
                    />
                  </div>
                  <div className="d-flex gap-1 mt-2">
                    <div style={{ width: '48%', height: 50, overflow: 'hidden', borderRadius: 8 }}>
                      <Image
                        src={testimonial.images[0]}
                        alt="Small 1"
                        width={80}
                        height={50}
                        style={{ borderRadius: '8px', objectFit: 'cover', width: '100%' }}
                      />
                    </div>
                    <div style={{ width: '48%', height: 50, overflow: 'hidden', borderRadius: 8 }}>
                      <Image
                        src={testimonial.images[1] || testimonial.images[0]}
                        alt="Small 2"
                        width={80}
                        height={50}
                        style={{ borderRadius: '8px', objectFit: 'cover', width: '100%' }}
                      />
                    </div>
                  </div>
                </>
              )}
            </Col>

            {/* Right - Testimonial Info */}
            <Col md={7}>
              <h6 className="fw-bold mb-1" style={{ fontSize: '1rem' }}>
                {testimonial.name} in {testimonial.location}
              </h6>
              <p className="text-success mb-2" style={{ fontSize: '0.85rem', fontWeight: '500' }}>
                {testimonial.tripType}, {testimonial.date}
              </p>
              <p className="text-dark mb-2" style={{ lineHeight: '1.5', fontSize: '0.9rem' }}>
                {testimonial.review.length > 150 
                  ? `${testimonial.review.substring(0, 150)}...` 
                  : testimonial.review}
              </p>

              {/* Stars */}
              <div className="d-flex align-items-center gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} style={{ color: '#FEC107', fontSize: '1.2rem' }}>
                    ★
                  </span>
                ))}
              </div>
            </Col>
          </Row>
        </Card>
      </Col>
    );
  };

  return (
    <section className="py-md-5 px-md-5 py-2 px-2">
      <Container>
        <div className="text-center mb-4">
          <h3 className="fw-bold">See what our happy customers say</h3>
        </div>

        {/* Testimonial Cards Row */}
        <Row>
          {currentTestimonials.map((testimonial) => renderTestimonialCard(testimonial))}
        </Row>

        {/* Pagination Buttons */}
        <div className="d-flex justify-content-end gap-2 mt-4">
          <Button 
            style={{ backgroundColor: currentPage === 0 ? '#F5F5F5' : '#14A15F', color: currentPage === 0 ? '#999999' : '#FFFFFF' }} 
            variant="light" 
            className="px-4 rounded-pill fw-semibold" 
            disabled={currentPage === 0}
            onClick={handlePrevious}
          >
            Previous
          </Button>
          <Button 
            style={{ backgroundColor: currentPage === totalPages - 1 ? '#F5F5F5' : '#14A15F', color: currentPage === totalPages - 1 ? '#999999' : '#FFFFFF' }} 
            className="px-4 rounded-pill fw-semibold border-0"
            disabled={currentPage === totalPages - 1}
            onClick={handleNext}
          >
            Next
          </Button>
        </div>
      </Container>

      <style jsx>{`
        @media (max-width: 600px) {
          section :global(.card) { padding: 1rem; }
          section :global(.row) { margin: 0; }
          section :global(.col-md-6) { padding: 0.5rem; }
        }
      `}</style>
    </section>
  );
}
