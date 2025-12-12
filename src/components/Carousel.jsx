import { useEffect, useMemo, useState } from 'react';

const Carousel = () => {
  const slides = useMemo(
    () => [
      {
        id: 1,
        image: '/src/assets/new-york-style-pizza.jpg',
        eyebrow: 'Chef’s Pick',
        title: 'New York Foldable Slices',
        description: 'Thin crust, blistered edges, and gooey mozzarella for days.',
      },
      {
        id: 2,
        image: '/src/assets/sicilian.jpg',
        eyebrow: 'Deep & Bold',
        title: 'Sicilian Pan Pizza',
        description: 'Crispy bottom, fluffy center, and a tomato bomb of flavor.',
      },
      {
        id: 3,
        image: '/src/assets/mexican.jpg',
        eyebrow: 'Heat Lover',
        title: 'Mexican Firecracker',
        description: 'Jalapeños, cheddar, and smoky beef for a spicy kick.',
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="hero-carousel">
      {slides.map((slide, slideIndex) => (
        <div
          key={slide.id}
          className={`carousel-slide ${slideIndex === index ? 'active' : ''}`}
        >
          <img src={slide.image} alt={slide.title} />
          <div className="slide-meta">
            <p className="slide-eyebrow">{slide.eyebrow}</p>
            <h3>{slide.title}</h3>
            <p>{slide.description}</p>
          </div>
        </div>
      ))}

      <button type="button" className="carousel-btn prev" onClick={prevSlide} aria-label="Previous slide">
        ‹
      </button>
      <button type="button" className="carousel-btn next" onClick={nextSlide} aria-label="Next slide">
        ›
      </button>

      <div className="carousel-indicators">
        {slides.map((slide, dotIndex) => (
          <button
            key={slide.id}
            type="button"
            className={dotIndex === index ? 'active' : ''}
            onClick={() => setIndex(dotIndex)}
            aria-label={`Go to slide ${dotIndex + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;