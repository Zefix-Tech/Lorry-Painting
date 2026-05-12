'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    { id: 1, title: 'Premium Body Paint', category: 'Full Restoration', image: '/images/IMG-20260506-WA0002.jpg' },
    { id: 2, title: 'Commercial Fleet', category: 'Surface Prep', image: '/images/IMG-20260506-WA0003.jpg' },
    { id: 3, title: 'Heavy Duty Gloss', category: 'Special Effects', image: '/images/IMG-20260506-WA0004.jpg' },
    { id: 4, title: 'Custom Branding', category: 'Branding', image: '/images/IMG-20260506-WA0005.jpg' },
    { id: 5, title: 'Industrial Finish', category: 'High-Gloss', image: '/images/IMG-20260506-WA0008.jpg' },
    { id: 6, title: 'Cargo Restoration', category: 'Full Restoration', image: '/images/IMG-20260506-WA0009.jpg' },
    { id: 7, title: 'Metallic Coating', category: 'Special Finish', image: '/images/IMG-20260506-WA0010.jpg' },
    { id: 8, title: 'Logistics Fleet', category: 'Protective Coating', image: '/images/IMG-20260506-WA0011.jpg' },
    { id: 9, title: 'Heavy Vehicle Art', category: 'Custom Paint', image: '/images/IMG-20260506-WA0012.jpg' },
    { id: 10, title: 'Chassis Protection', category: 'Industrial', image: '/images/IMG-20260506-WA0013.jpg' },
    { id: 11, title: 'High-Impact Paint', category: 'Durability', image: '/images/IMG-20260506-WA0014.jpg' },
    { id: 12, title: 'Precision Detailing', category: 'Surface Finish', image: '/images/IMG-20260506-WA0016.jpg' },
    { id: 13, title: 'Express Service', category: 'Quick Turnaround', image: '/images/IMG-20260506-WA0017.jpg' },
    { id: 14, title: 'Luxury Fleet', category: 'Premium Finish', image: '/images/IMG-20260506-WA0018.jpg' },
    { id: 15, title: 'Rugged Coating', category: 'Off-Road Ready', image: '/images/IMG-20260506-WA0019.jpg' },
    { id: 16, title: 'Ultimate Shine', category: 'Showroom Quality', image: '/images/IMG-20260506-WA0020.jpg' },
  ];

  const openLightbox = (index) => {
    setSelectedImage(projects[index]);
    setCurrentIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = (e) => {
    e.stopPropagation();
    const nextIdx = (currentIndex + 1) % projects.length;
    setSelectedImage(projects[nextIdx]);
    setCurrentIndex(nextIdx);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    const prevIdx = (currentIndex - 1 + projects.length) % projects.length;
    setSelectedImage(projects[prevIdx]);
    setCurrentIndex(prevIdx);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage(e);
      if (e.key === 'ArrowLeft') prevImage(e);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, currentIndex]);

  return (
    <section id="portfolio" className="section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our <span className="text-gradient">Gallery</span></h2>
          <p>Browse through our recent projects and see the quality of our work firsthand.</p>
        </div>
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="portfolio-item"
              onClick={() => openLightbox(index)}
            >
              <div className="portfolio-image-container">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="portfolio-image"
                />
                <div className="portfolio-overlay">
                  <div className="overlay-content">
                    <span className="category">{project.category}</span>
                    <h3>{project.title}</h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>&times;</button>
          
          <button className="lightbox-nav lightbox-prev" onClick={prevImage}>&#10094;</button>
          <button className="lightbox-nav lightbox-next" onClick={nextImage}>&#10095;</button>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={selectedImage.image} 
              alt={selectedImage.title} 
              className="lightbox-image"
            />
            <div className="lightbox-caption">
              <span className="category">{selectedImage.category}</span>
              <h3>{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
