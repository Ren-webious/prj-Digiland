// the wrapper of second page in mobile size
import { useEffect, useState } from 'react';

// Import both components
import MidrangePage from './MidrangePage'; //  desktop/lg version
import SmllMid from './SmllMid'; //mobile version

export default function MidrangeWrapper() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Function to check screen size
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024); // 1024px is Tailwind's lg breakpoint
    };

    // Check on initial load
    checkScreenSize();

    //  event listener for window resize
    window.addEventListener('resize', checkScreenSize);

    // Cleanup event listener
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  //  appropriate component based on screen size
  return isMobile ? <SmllMid /> : <MidrangePage />;
}
