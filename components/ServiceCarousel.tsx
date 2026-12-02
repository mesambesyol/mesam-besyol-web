import React, { useRef, useEffect, useCallback } from 'react';
import { Service } from '../types';
import ServiceCard from './ServiceCard';

interface ServiceCarouselProps {
  services: Service[];
}

const ServiceCarousel: React.FC<ServiceCarouselProps> = ({ services }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isTouching = useRef(false);
  const isUserScrolling = useRef(false);
  const isVisible = useRef(true);
  const lastProgrammaticTime = useRef(0);
  const singleSetWidthRef = useRef(0);
  const exactScrollRef = useRef(0);
  const resumeTimeoutRef = useRef<number | null>(null);

  // Triple items for seamless infinite auto-scroll & bidirectional swipe runway
  const scrollItems = services && services.length > 0 ? [...services, ...services, ...services] : [];

  const updateDimensions = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;
    const width = container.scrollWidth / 3;
    if (width > 0) {
      singleSetWidthRef.current = width;
      if (container.scrollLeft === 0 && exactScrollRef.current === 0) {
        lastProgrammaticTime.current = performance.now();
        container.scrollLeft = width;
        exactScrollRef.current = width;
      }
    }
  }, []);

  const normalizePosition = useCallback(() => {
    const container = scrollRef.current;
    const singleSetWidth = singleSetWidthRef.current;
    if (!container || singleSetWidth <= 0) return;

    let current = container.scrollLeft;
    if (current >= singleSetWidth * 2) {
      current -= singleSetWidth;
      lastProgrammaticTime.current = performance.now();
      container.scrollLeft = current;
    } else if (current < singleSetWidth * 0.5) {
      current += singleSetWidth;
      lastProgrammaticTime.current = performance.now();
      container.scrollLeft = current;
    }
    exactScrollRef.current = current;
  }, []);

  const scheduleResume = useCallback(() => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
    }
    resumeTimeoutRef.current = window.setTimeout(() => {
      if (!isTouching.current) {
        normalizePosition();
        isUserScrolling.current = false;
      }
    }, 1000);
  }, [normalizePosition]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || scrollItems.length === 0) return;

    updateDimensions();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && trackRef.current) {
      resizeObserver = new ResizeObserver(() => {
        updateDimensions();
      });
      resizeObserver.observe(trackRef.current);
    }

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible.current = entry.isIntersecting;
          });
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(container);
    }

    let animationId: number;
    let lastTime = performance.now();
    const pixelsPerSecond = 48;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (
        container &&
        isVisible.current &&
        !isTouching.current &&
        !isUserScrolling.current &&
        singleSetWidthRef.current > 0
      ) {
        exactScrollRef.current += pixelsPerSecond * dt;
        const singleSetWidth = singleSetWidthRef.current;
        if (exactScrollRef.current >= singleSetWidth * 2) {
          exactScrollRef.current -= singleSetWidth;
        } else if (exactScrollRef.current <= 0) {
          exactScrollRef.current += singleSetWidth;
        }
        lastProgrammaticTime.current = now;
        container.scrollLeft = exactScrollRef.current;
      }

      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationId);
      if (resumeTimeoutRef.current) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
    };
  }, [scrollItems.length, updateDimensions]);

  if (!services || services.length === 0) {
    return null;
  }

  const handleInteractionStart = () => {
    isTouching.current = true;
    isUserScrolling.current = true;
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
    }
  };

  const handleInteractionEnd = () => {
    isTouching.current = false;
    if (scrollRef.current) {
      exactScrollRef.current = scrollRef.current.scrollLeft;
    }
    scheduleResume();
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > 0 || e.shiftKey) {
      isUserScrolling.current = true;
      if (scrollRef.current) {
        exactScrollRef.current = scrollRef.current.scrollLeft;
      }
      scheduleResume();
    }
  };

  const handleScroll = () => {
    if (performance.now() - lastProgrammaticTime.current < 150) {
      return;
    }
    isUserScrolling.current = true;
    if (scrollRef.current) {
      exactScrollRef.current = scrollRef.current.scrollLeft;
    }
    scheduleResume();
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Auto-scrolling & native momentum-safe touch/swipeable container */}
      <div
        ref={scrollRef}
        onTouchStart={handleInteractionStart}
        onTouchEnd={handleInteractionEnd}
        onTouchCancel={handleInteractionEnd}
        onMouseDown={handleInteractionStart}
        onMouseUp={handleInteractionEnd}
        onMouseLeave={() => {
          if (isTouching.current) handleInteractionEnd();
        }}
        onWheel={handleWheel}
        onScroll={handleScroll}
        className="overflow-x-auto overscroll-x-contain pb-6 pt-2 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] cursor-grab active:cursor-grabbing"
        style={{ WebkitOverflowScrolling: 'touch', scrollBehavior: 'auto' }}
      >
        <div ref={trackRef} className="flex w-max gap-4 px-2">
          {scrollItems.map((service, index) => (
            <div
              key={`service-${service.id}-${index}`}
              className="flex-shrink-0 w-80 sm:w-96 h-full"
            >
              <div className="h-full">
                <ServiceCard service={service} isFeatured={false} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceCarousel;
