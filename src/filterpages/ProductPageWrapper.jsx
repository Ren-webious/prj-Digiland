// filterpages/ProductPageWrapper.jsx
import { useEffect, useState } from 'react';
import DesktopProductPage from './DesktopProductPage';
import MobileProductPage from './MobileProductPage';
import { useParams } from 'react-router-dom';

export default function ProductPageWrapper() {
  const [isMobile, setIsMobile] = useState(false);
  const { id } = useParams(); // Get the product ID from the URL

  useEffect(() => {
    // Function to check screen size
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024); // 1024px is Tailwind's lg breakpoint
    };

    // Check on initial load
    checkScreenSize();

    // Add event listener for window resize
    window.addEventListener('resize', checkScreenSize);

    // Cleanup event listener
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Render appropriate component based on screen size
  return isMobile ? 
    <MobileProductPage productId={id} /> : 
    <DesktopProductPage productId={id} />;
}
