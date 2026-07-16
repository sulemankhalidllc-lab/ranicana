// BrushDivider — the site's signature structural element.
// It re-draws the yellow paint-swipe from the can label as a section
// break, so every page transition echoes the physical product.
export default function BrushDivider({ flip = false, color = '#FFD400' }) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-[70px] md:h-[110px]"
      >
        <path
          d="M0,64 C240,10 420,110 720,58 C1000,10 1180,100 1440,40 L1440,120 L0,120 Z"
          fill={color}
        />
        <path
          d="M0,80 C260,40 460,118 760,70 C1020,30 1220,110 1440,64 L1440,120 L0,120 Z"
          fill={color}
          opacity="0.55"
        />
      </svg>
    </div>
  )
}
