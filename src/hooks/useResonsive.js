"use client";

import { useState, useEffect } from "react";

export const useResponsive = () => {
  const [screenSize, setScreenSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 1200,
    height: typeof window !== "undefined" ? window.innerHeight : 800,
  });

  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      setScreenSize({ width, height });

      // Mobile: < 768px
      setIsMobile(width < 768);

      // Tablet: 768px - 1023px
      setIsTablet(width >= 768 && width < 1024);

      // Desktop: 1024px - 1919px
      setIsDesktop(width >= 1024 && width < 1920);

      // Large Screen: >= 1920px
      setIsLargeScreen(width >= 1920);
    };

    // Set initial values
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getGridCols = () => {
    if (isMobile) return 1;
    if (isTablet) return 2;
    if (isDesktop) return 3;
    return 4; // Large screen
  };

  const getContainerPadding = () => {
    if (isMobile) return "px-4";
    if (isTablet) return "px-6";
    return "px-8";
  };

  const getSectionPadding = () => {
    if (isMobile) return "py-8";
    if (isTablet) return "py-12";
    return "py-16";
  };

  return {
    screenSize,
    isMobile,
    isTablet,
    isDesktop,
    isLargeScreen,
    getGridCols,
    getContainerPadding,
    getSectionPadding,
  };
};
