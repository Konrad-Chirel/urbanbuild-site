import React, { useRef } from 'react';

const Carousel = ({ children }) => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full group">
      {/* Navigation Buttons (visible on hover or mobile) */}
      <div className="absolute inset-y-0 left-0 flex items-center z-20">
        <button 
          onClick={scrollLeft}
          className="bg-primary/90 text-on-primary w-12 h-12 flex items-center justify-center -ml-4 shadow-lg hover:bg-secondary-container hover:text-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
          aria-label="Previous"
        >
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
      </div>

      {/* Scrollable Container */}
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-6 pb-4 pt-4 px-4 -mx-4"
        style={{ scrollBehavior: 'smooth' }}
      >
        {React.Children.map(children, (child, index) => (
          <div key={index} className="snap-center shrink-0 w-full sm:w-[350px] md:w-[400px]">
            {child}
          </div>
        ))}
      </div>

      <div className="absolute inset-y-0 right-0 flex items-center z-20">
        <button 
          onClick={scrollRight}
          className="bg-primary/90 text-on-primary w-12 h-12 flex items-center justify-center -mr-4 shadow-lg hover:bg-secondary-container hover:text-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
          aria-label="Next"
        >
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
      </div>
    </div>
  );
};

export default Carousel;
