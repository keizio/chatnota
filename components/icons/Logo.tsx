const Logo = ({ width, height, color, bgColor }: { width: number; height: number; color: string; bgColor: string }) => {
  return (
		<svg
			width={width}
			height={height}
			viewBox="0 0 800 400"
			xmlns="http://www.w3.org/2000/svg"
		>
			<g
				transform="translate(50, 100)"
				fill="none"
				stroke={color}
				strokeWidth="12"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<path
					d="M75,140 L45,165 L45,125 C20,110 5,80 5,50 C5,15 35,-15 75,-15 C115,-15 145,15 145,50 C145,65 140,80 130,95"
					fill={bgColor}
				/>
				<line x1="105" y1="75" x2="150" y2="75" strokeWidth="8" />
				<line x1="105" y1="100" x2="150" y2="100" strokeWidth="8" />
				<line x1="105" y1="125" x2="130" y2="125" strokeWidth="8" />
				<circle cx="35" cy="70" r="5" fill={color} stroke="none" />
				<circle cx="65" cy="70" r="5" fill={color} stroke="none" />
				<circle cx="95" cy="70" r="5" fill={color} stroke="none" />
			</g>
			<text
				x="250"
				y="215"
				fontFamily="Arial, sans-serif"
				fontWeight="bold"
				fontSize="120"
				fill={color}
				letterSpacing="-2"
			>
				chatn
				<tspan textDecoration="underline" dy="0">
					o
				</tspan>
				ta
			</text>
		</svg>
	)
};

export default Logo