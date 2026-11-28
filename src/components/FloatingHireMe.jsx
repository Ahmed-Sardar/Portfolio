import { useEffect, useRef, useState } from "react";
import { Mail } from "lucide-react";

export default function FloatingHireMe() {
  const buttonRef = useRef(null);
  const paused = useRef(false);
  const [position, setPosition] = useState(null);

  useEffect(() => {
    let pointer = null;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const trackPointer = (event) => {
      if (event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
    };
    const clearPointer = () => { pointer = null; };
    const clamp = (point) => {
      const { offsetWidth: width, offsetHeight: height } = buttonRef.current;
      return {
        x: Math.max(16, Math.min(point.x, window.innerWidth - width - 16)),
        y: Math.max(16, Math.min(point.y, window.innerHeight - height - 16)),
      };
    };
    const onResize = () => setPosition((current) => current ? clamp(current) : null);

    // Sample the latest pointer location every seven seconds. An offset keeps
    // the button clear of the item the visitor is pointing at.
    const timer = window.setInterval(() => {
      if (!pointer || paused.current || document.activeElement === buttonRef.current || !finePointer.matches || reducedMotion.matches) return;
      setPosition(clamp({ x: pointer.x + 24, y: pointer.y + 24 }));
    }, 7000);

    window.addEventListener("pointermove", trackPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", clearPointer);
    window.addEventListener("blur", clearPointer);
    window.addEventListener("resize", onResize);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pointermove", trackPointer);
      document.documentElement.removeEventListener("pointerleave", clearPointer);
      window.removeEventListener("blur", clearPointer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      className="floating-hire-me"
      style={position ? { left: position.x, top: position.y } : undefined}
    >
      <a
        ref={buttonRef}
        href="#contact"
        className="btn-primary whitespace-nowrap"
        onPointerEnter={() => { paused.current = true; }}
        onPointerLeave={() => { paused.current = false; }}
        onFocus={() => { paused.current = true; }}
        onBlur={() => { paused.current = false; }}
      >
        <Mail size={16} aria-hidden="true" />
        Hire Me
      </a>
    </div>
  );
}
