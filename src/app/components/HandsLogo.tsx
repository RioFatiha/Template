interface HandsLogoProps {
  className?: string;
}

export function HandsLogo({ className = "w-5 h-5" }: HandsLogoProps) {
  return (
    <svg
      viewBox="0 0 100 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Left wrist/forearm coming from bottom */}
      <path
        d="M25 100 Q30 85 35 70 Q38 60 42 50"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      />
      
      {/* Right wrist/forearm coming from top */}
      <path
        d="M75 20 Q70 35 65 50 Q62 60 58 70"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      />
      
      {/* Left hand palm - positioned more vertically */}
      <ellipse
        cx="40"
        cy="52"
        rx="6"
        ry="14"
        fill="currentColor"
        opacity="0.85"
        transform="rotate(-15 40 52)"
      />
      
      {/* Right hand palm - positioned more vertically */}
      <ellipse
        cx="60"
        cy="68"
        rx="6"
        ry="14"
        fill="currentColor"
        opacity="0.85"
        transform="rotate(15 60 68)"
      />
      
      {/* Left thumb - positioned naturally */}
      <ellipse
        cx="35"
        cy="48"
        rx="3"
        ry="7"
        fill="currentColor"
        opacity="0.9"
        transform="rotate(-35 35 48)"
      />
      
      {/* Right thumb - positioned naturally */}
      <ellipse
        cx="65"
        cy="72"
        rx="3"
        ry="7"
        fill="currentColor"
        opacity="0.9"
        transform="rotate(35 65 72)"
      />
      
      {/* Central clasping area - where hands meet and hold */}
      <ellipse
        cx="50"
        cy="60"
        rx="10"
        ry="15"
        fill="currentColor"
        opacity="0.75"
      />
      
      {/* Left hand fingers reaching around */}
      <ellipse
        cx="42"
        cy="65"
        rx="2"
        ry="8"
        fill="currentColor"
        opacity="0.9"
        transform="rotate(-10 42 65)"
      />
      <ellipse
        cx="45"
        cy="68"
        rx="2"
        ry="9"
        fill="currentColor"
        opacity="0.9"
        transform="rotate(-5 45 68)"
      />
      <ellipse
        cx="48"
        cy="70"
        rx="2"
        ry="8"
        fill="currentColor"
        opacity="0.9"
        transform="rotate(0 48 70)"
      />
      <ellipse
        cx="51"
        cy="71"
        rx="1.5"
        ry="6"
        fill="currentColor"
        opacity="0.9"
        transform="rotate(5 51 71)"
      />
      
      {/* Right hand fingers wrapping around */}
      <ellipse
        cx="58"
        cy="55"
        rx="2"
        ry="8"
        fill="currentColor"
        opacity="0.9"
        transform="rotate(10 58 55)"
      />
      <ellipse
        cx="55"
        cy="52"
        rx="2"
        ry="9"
        fill="currentColor"
        opacity="0.9"
        transform="rotate(5 55 52)"
      />
      <ellipse
        cx="52"
        cy="50"
        rx="2"
        ry="8"
        fill="currentColor"
        opacity="0.9"
        transform="rotate(0 52 50)"
      />
      <ellipse
        cx="49"
        cy="49"
        rx="1.5"
        ry="6"
        fill="currentColor"
        opacity="0.9"
        transform="rotate(-5 49 49)"
      />
      
      {/* Finger interlocking - the key detail from your image */}
      <path
        d="M46 62 Q50 58 54 62 Q50 66 46 62"
        fill="currentColor"
        opacity="0.7"
      />
      <path
        d="M48 58 Q50 56 52 58 Q50 62 48 58"
        fill="currentColor"
        opacity="0.6"
      />
      
      {/* Knuckle and joint details */}
      <circle cx="44" cy="60" r="0.8" fill="currentColor" opacity="0.4" />
      <circle cx="47" cy="62" r="0.8" fill="currentColor" opacity="0.4" />
      <circle cx="50" cy="64" r="0.8" fill="currentColor" opacity="0.4" />
      <circle cx="53" cy="62" r="0.8" fill="currentColor" opacity="0.4" />
      <circle cx="56" cy="60" r="0.8" fill="currentColor" opacity="0.4" />
      
      {/* Gentle highlight showing the tender connection */}
      <ellipse
        cx="50"
        cy="58"
        rx="5"
        ry="3"
        fill="currentColor"
        opacity="0.15"
      />
      
      {/* Subtle depth shadows */}
      <ellipse
        cx="48"
        cy="62"
        rx="6"
        ry="8"
        fill="currentColor"
        opacity="0.08"
        transform="rotate(-10 48 62)"
      />
      <ellipse
        cx="52"
        cy="58"
        rx="6"
        ry="8"
        fill="currentColor"
        opacity="0.08"
        transform="rotate(10 52 58)"
      />
    </svg>
  );
}