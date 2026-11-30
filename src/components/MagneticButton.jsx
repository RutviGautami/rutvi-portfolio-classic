import React from "react";

/**
 * Clean CTA button with Webflow-inspired vertical text roll & hover luminance sweep.
 */
export default function MagneticButton({
  children,
  className = "",
  as = "button",
  href,
  onClick,
  ...props
}) {
  const Component = href ? "a" : as;

  return (
    <Component
      href={href}
      onClick={onClick}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden transition-transform duration-200 active:scale-[0.98] ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] bg-white/15"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Component>
  );
}
