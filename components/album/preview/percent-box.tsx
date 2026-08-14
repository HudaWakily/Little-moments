import { cn } from "@/lib/utils";

interface PercentBoxProps {
  x: number;
  y: number;
  width: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function PercentBox({
  x,
  y,
  width,
  height,
  className,
  style,
  children,
}: PercentBoxProps) {
  return (
    <div
      className={cn("absolute", className)}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${width}%`,
        ...(height !== undefined ? { height: `${height}%` } : {}),
        ...style,
      }}
    >
      {children}
    </div>
  );
}
