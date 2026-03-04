const Logo = ({ width, height, color, bgColor }: { width: number; height: number; color: string; bgColor: string }) => {
  return (
    <svg width={width} height={height} viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(50, 100)" fill="none" stroke={color} stroke-width="12" stroke-linecap="round" stroke-linejoin="round">
        <path d="M75,140 L45,165 L45,125 C20,110 5,80 5,50 C5,15 35,-15 75,-15 C115,-15 145,15 145,50 C145,65 140,80 130,95" fill={bgColor} />
        <path d="M100,20 L150,20 L175,45 L175,130 C175,140 165,150 155,150 L100,150 C90,150 80,140 80,130 L80,40 C80,30 90,20 100,20 Z" fill={bgColor} />
        <path d="M150,20 L150,45 L175,45" />
        <line x1="105" y1="75" x2="150" y2="75" stroke-width="8" />
        <line x1="105" y1="100" x2="150" y2="100" stroke-width="8" />
        <line x1="105" y1="125" x2="130" y2="125" stroke-width="8" />
        <circle cx="35" cy="70" r="5" fill={color} stroke="none" />
        <circle cx="65" cy="70" r="5" fill={color} stroke="none" />
        <circle cx="95" cy="70" r="5" fill={color} stroke="none" />
      </g>
      <text x="250" y="215" font-family="Arial, sans-serif" font-weight="bold" font-size="120" fill={color} letter-spacing="-2">
        chatn<tspan text-decoration="underline" dy="0">o</tspan>ta
      </text>
    </svg>
  );
};

export default Logo