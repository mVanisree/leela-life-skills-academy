interface WaveDividerProps {
  flip?: boolean;
  className?: string;
  color?: string;
}

export const WaveDivider = ({ flip, className = "", color = "hsl(var(--background))" }: WaveDividerProps) => (
  <div className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""} ${className}`}>
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-[60px] sm:h-[80px]">
      <path
        d="M0,0 C150,90 350,0 600,60 C850,120 1050,30 1200,80 L1200,120 L0,120 Z"
        fill={color}
      />
    </svg>
  </div>
);
