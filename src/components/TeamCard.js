'use client';

import { useEffect, useRef } from 'react';
import './TeamCard.css';

const TeamCard = ({ name, title, image, socialLinks }) => {
  const cardRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const canvas = canvasRef.current;
    
    if (!card || !canvas) return;

    // Track if user is currently using touch vs mouse
    let isUsingTouch = false;
    let hasMouseMoved = false;
    let animationFrameId = null;
    
    // Ripple state
    let rippleActive = false;
    let rippleStartTime = 0;
    let rippleDuration = 800; // ms
    let rippleOriginX = 0;
    let rippleOriginY = 0;
    
    // Function to detect if device is primarily touch-only (mobile/tablet)
    const isPrimaryTouchDevice = () => {
      return (
        // Check for mobile user agents (phones/tablets)
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        // Check for small screen sizes (likely mobile/tablet)
        window.innerWidth <= 768 ||
        // Check if primary pointer is coarse (touch-first devices)
        (window.matchMedia && window.matchMedia("(pointer: coarse)").matches)
      );
    };

    // Set canvas size
    canvas.width = card.clientWidth;
    canvas.height = card.clientHeight;
    
    // Constants for the grid effect - make them responsive to card size
    const getResponsiveGridSize = () => Math.max(8, Math.floor(card.clientWidth / 20));
    const getResponsiveMaxDepth = () => Math.max(15, Math.floor(card.clientWidth / 10));
    const getResponsiveEffectRadius = () => Math.max(50, Math.floor(card.clientWidth / 3));
    
    // Get the canvas context for drawing
    const ctx = canvas.getContext('2d');
    
    // Initialize grid
    let isHovering = false;
    let mouseX = card.clientWidth / 2;
    let mouseY = card.clientHeight / 2;
    
    // Animation loop to support ripple effect and live hover updates
    const startAnimation = () => {
      if (animationFrameId) return; // already running
      const step = () => {
        // If there's hover or an active ripple, keep animating
        drawGrid();
        const now = performance.now();
        let keepGoing = false;
        if (rippleActive) {
          const elapsed = now - rippleStartTime;
          if (elapsed < rippleDuration) {
            keepGoing = true;
          } else {
            rippleActive = false;
            // If there's no hover, hide grid after ripple ends
            if (!isHovering) {
              canvas.style.opacity = '0';
              card.style.backgroundColor = '';
            }
          }
        }
        if (isHovering) keepGoing = true;
        if (keepGoing) {
          animationFrameId = requestAnimationFrame(step);
        } else {
          animationFrameId = null;
        }
      };
      animationFrameId = requestAnimationFrame(step);
    };
    
    // Function to draw the grid with distortion
    function drawGrid() {
      // Get responsive values
      const GRID_SIZE = getResponsiveGridSize();
      const MAX_DEPTH = getResponsiveMaxDepth();
      const EFFECT_RADIUS = getResponsiveEffectRadius();
      const now = performance.now();
      const diag = Math.hypot(canvas.width, canvas.height);
      const rippleMaxRadius = diag * 0.8; // how far ripple travels
      const rippleBand = EFFECT_RADIUS * 0.35; // band thickness for the ring
      
      // Clear the canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Set line style
      ctx.strokeStyle = 'rgba(220, 220, 255, 0.7)';
      ctx.lineWidth = 1;
      
      // Draw vertical lines with distortion
      for (let x = 0; x <= canvas.width; x += GRID_SIZE) {
        ctx.beginPath();
        
        for (let y = 0; y <= canvas.height; y += 2) {
          // Calculate distortion at this point
          const distXH = x - mouseX;
          const distYH = y - mouseY;
          const distMouse = Math.hypot(distXH, distYH);
          const distortionFactor = Math.max(0, 1 - distMouse / EFFECT_RADIUS);
          const hoverPush = isHovering ? Math.pow(distortionFactor, 2) * MAX_DEPTH : 0;

          // Ripple component
          let ripplePush = 0;
          let distXR = x - rippleOriginX;
          let distYR = y - rippleOriginY;
          const distRipple = Math.hypot(distXR, distYR);
          if (rippleActive) {
            const t = Math.min(1, Math.max(0, (now - rippleStartTime) / rippleDuration));
            const r = t * rippleMaxRadius;
            const ring = Math.exp(-Math.pow(distRipple - r, 2) / (2 * rippleBand * rippleBand));
            ripplePush = MAX_DEPTH * ring;
          }

          const pushX = (distXH / (distMouse || 1)) * hoverPush + (distXR / (distRipple || 1)) * ripplePush;
          const newX = x + pushX;
          
          // Draw point
          if (y === 0) {
            ctx.moveTo(newX, y);
          } else {
            ctx.lineTo(newX, y);
          }
        }
        
        ctx.stroke();
      }
      
      // Draw horizontal lines with distortion
      for (let y = 0; y <= canvas.height; y += GRID_SIZE) {
        ctx.beginPath();
        
        for (let x = 0; x <= canvas.width; x += 2) {
          // Calculate distortion at this point
          const distXH = x - mouseX;
          const distYH = y - mouseY;
          const distMouse = Math.hypot(distXH, distYH);
          const distortionFactor = Math.max(0, 1 - distMouse / EFFECT_RADIUS);
          const hoverPush = isHovering ? Math.pow(distortionFactor, 2) * MAX_DEPTH : 0;

          // Ripple component
          let ripplePush = 0;
          let distXR = x - rippleOriginX;
          let distYR = y - rippleOriginY;
          const distRipple = Math.hypot(distXR, distYR);
          if (rippleActive) {
            const t = Math.min(1, Math.max(0, (now - rippleStartTime) / rippleDuration));
            const r = t * rippleMaxRadius;
            const ring = Math.exp(-Math.pow(distRipple - r, 2) / (2 * rippleBand * rippleBand));
            ripplePush = MAX_DEPTH * ring;
          }

          const pushY = (distYH / (distMouse || 1)) * hoverPush + (distYR / (distRipple || 1)) * ripplePush;
          const newY = y + pushY;
          
          // Draw point
          if (x === 0) {
            ctx.moveTo(x, newY);
          } else {
            ctx.lineTo(x, newY);
          }
        }
        
        ctx.stroke();
      }
      
      // Add a subtle glow at the center of distortion when hovering
      if (isHovering) {
        const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, EFFECT_RADIUS);
        gradient.addColorStop(0, 'rgba(0, 191, 255, 0.4)');
        gradient.addColorStop(0.5, 'rgba(0, 191, 255, 0.2)');
        gradient.addColorStop(1, 'rgba(0, 191, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, EFFECT_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      }

      // Add a subtle glow ring for the ripple
      if (rippleActive) {
        const t = Math.min(1, Math.max(0, (now - rippleStartTime) / rippleDuration));
        const r = t * rippleMaxRadius;
        const grd = ctx.createRadialGradient(rippleOriginX, rippleOriginY, Math.max(0, r - rippleBand), rippleOriginX, rippleOriginY, r + rippleBand);
        grd.addColorStop(0, 'rgba(0, 191, 255, 0)');
        grd.addColorStop(0.5, 'rgba(0, 191, 255, 0.3)');
        grd.addColorStop(1, 'rgba(0, 191, 255, 0)');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(rippleOriginX, rippleOriginY, r + rippleBand, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    // Add event listeners for mouse interaction
    const handleMouseMove = (e) => {
      // Only process if not using touch
      if (isUsingTouch) return;
      
      hasMouseMoved = true;
      const rect = card.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      
      // ensure the grid updates smoothly while hovering
      if (isHovering && !animationFrameId) startAnimation();
    };
    
    const handleMouseEnter = () => {
      // Only activate hover if not using touch
      if (isUsingTouch) return;
      
      isHovering = true;
      
      // Set background color for the card
      card.style.backgroundColor = '#080820';
      
      // Show grid with initial distortion
      canvas.style.opacity = '1';
      startAnimation();
    };
    
    const handleMouseLeave = () => {
      // Only deactivate hover if not using touch
      if (isUsingTouch) return;
      
      isHovering = false;
      
      // Restore card's background color
      card.style.backgroundColor = '';
      
      // Hide grid
      canvas.style.opacity = '0';
    };
    
    // Helper: trigger a ripple at (x, y)
    const triggerRipple = (x, y) => {
      rippleOriginX = x;
      rippleOriginY = y;
      rippleStartTime = performance.now();
      rippleActive = true;
      // Ensure grid is visible during ripple
      canvas.style.opacity = '1';
      if (!isHovering) {
        card.style.backgroundColor = '#080820';
      }
      startAnimation();
    };

    // Touch event handlers to track touch usage and run ripple
    const handleTouchStart = (e) => {
      isUsingTouch = true;
      hasMouseMoved = false;
      const rect = card.getBoundingClientRect();
      const touch = e.touches && e.touches[0];
      const x = touch ? touch.clientX - rect.left : rect.width / 2;
      const y = touch ? touch.clientY - rect.top : rect.height / 2;
      // If grid isn't up via hover, show it, ripple, then we'll hide after
      triggerRipple(x, y);
    };
    
    const handleTouchEnd = () => {
      // Reset touch flag after a delay to allow mouse events
      setTimeout(() => {
        if (!hasMouseMoved) {
          isUsingTouch = false;
        }
      }, 300);
    };
    
    // Reset touch flag when mouse is used
    const handleMouseDown = () => {
      isUsingTouch = false;
    };

    // Click to trigger ripple (works for mouse/trackpad)
    const handleClick = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      triggerRipple(x, y);
    };
    
    const handleResize = () => {
      // Debounce resize events for better performance
      clearTimeout(card.resizeTimeout);
      card.resizeTimeout = setTimeout(() => {
        canvas.width = card.clientWidth;
        canvas.height = card.clientHeight;
        // Reset mouse position to center for new dimensions
        mouseX = card.clientWidth / 2;
        mouseY = card.clientHeight / 2;
        startAnimation();
      }, 100);
    };
    
    // Attach event listeners based on device type
    if (!isPrimaryTouchDevice()) {
      // For devices with mouse/trackpad capability (including touch laptops)
      card.addEventListener('mousemove', handleMouseMove);
      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);
      card.addEventListener('mousedown', handleMouseDown);
    }
    // Always support ripple via click/touch
    card.addEventListener('click', handleClick);
    card.addEventListener('touchstart', handleTouchStart, { passive: true });
    card.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('resize', handleResize);
    
    // Initial draw
    startAnimation();
    
    // Cleanup function
    return () => {
      if (!isPrimaryTouchDevice()) {
        card.removeEventListener('mousemove', handleMouseMove);
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
        card.removeEventListener('mousedown', handleMouseDown);
      }
      card.removeEventListener('click', handleClick);
      card.removeEventListener('touchstart', handleTouchStart);
      card.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('resize', handleResize);
      if (card.resizeTimeout) {
        clearTimeout(card.resizeTimeout);
      }
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="card" ref={cardRef}>
      <canvas className="grid-canvas" ref={canvasRef}></canvas>
      <div 
        className="card-top-image" 
        style={{ 
          backgroundImage: image ? `url(${image})` : `url('/images/groot0.png')` 
        }}
      ></div>
      <div className="card-content">
        <h2 className="card-name">{name || 'Groot'}</h2>
        <p className="card-title">{title || 'Tree'}</p>
        <div className="social-icons">
          <a href={socialLinks?.twitter || '#'} className="social-icon">
            <i className="fab fa-twitter"></i>
          </a>
          <a href={socialLinks?.linkedin || '#'} className="social-icon">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a href={socialLinks?.github || '#'} className="social-icon">
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
