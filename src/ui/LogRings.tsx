type LogRingsProps = {
  className: string;
};

const radii = [8, 18, 28, 38, 48] as const;

export function LogRings({ className }: LogRingsProps) {
  return (
    <svg
      className={`log-rings ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {radii.map((radius) => (
        <circle
          key={radius}
          cx="50"
          cy="50"
          r={radius}
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}
