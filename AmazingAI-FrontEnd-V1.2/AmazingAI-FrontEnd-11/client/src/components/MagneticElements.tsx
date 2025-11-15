import { useEffect } from 'react';

export function MagneticElements() {
  useEffect(() => {
    const magneticElements = document.querySelectorAll('[data-magnetic="true"]');
    
    const handleMouseMove = (e: MouseEvent) => {
      magneticElements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const elementCenterX = rect.left + rect.width / 2;
        const elementCenterY = rect.top + rect.height / 2;
        
        const distanceX = e.clientX - elementCenterX;
        const distanceY = e.clientY - elementCenterY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        
        const magneticRadius = 120;
        
        if (distance < magneticRadius) {
          const strength = (magneticRadius - distance) / magneticRadius;
          const moveX = distanceX * strength * 0.3;
          const moveY = distanceY * strength * 0.3;
          
          (element as HTMLElement).style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + strength * 0.05})`;
        } else {
          (element as HTMLElement).style.transform = 'translate(0px, 0px) scale(1)';
        }
      });
    };

    const handleMouseLeave = () => {
      magneticElements.forEach((element) => {
        (element as HTMLElement).style.transform = 'translate(0px, 0px) scale(1)';
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return null;
}
