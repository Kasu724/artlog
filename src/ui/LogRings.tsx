type LogRingsProps = {
  className: string;
  count?: 2 | 3 | 4 | 5;
};

const radii = [8, 18, 28, 38, 48] as const;

export function LogRings({ className, count = 5 }: LogRingsProps) {
  return (
    <svg
      className={`log-rings ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {radii.slice(-count).map((radius) => (
        <circle
          key={radius}
          cx="50"
          cy="50"
          r={radius}
          stroke="currentColor"
          strokeWidth="0.9"
        />
      ))}
    </svg>
  );
}
