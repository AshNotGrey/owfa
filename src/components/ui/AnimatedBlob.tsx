interface AnimatedBlobProps {
  className?: string;
}

/**
 * Animated organic metaball blob with 5 distinct spheres drifting on
 * independent, non-synchronized paths and prime-length durations.
 */
export function AnimatedBlob({ className = '' }: AnimatedBlobProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`.trim()}
    >
      <div className="relative flex h-full w-full items-center justify-center blur-lg">
        <div className="blob-a absolute left-[6%] top-[10%] h-[48%] w-[48%] rounded-full bg-gradient-to-br from-accent-violet via-accent-pink to-accent-violet opacity-90 will-change-transform" />
        <div className="blob-b absolute bottom-[8%] right-[6%] h-[44%] w-[44%] rounded-full bg-gradient-to-tr from-accent-coral via-accent-pink to-accent-coral opacity-90 will-change-transform" />
        <div className="blob-c absolute bottom-[18%] left-[16%] h-[32%] w-[32%] rounded-full bg-gradient-to-br from-accent-pink to-accent-violet opacity-85 will-change-transform" />
        <div className="blob-d absolute right-[14%] top-[14%] h-[28%] w-[28%] rounded-full bg-accent-coral opacity-80 will-change-transform" />
        <div className="blob-e absolute left-[38%] top-[34%] h-[36%] w-[36%] rounded-full bg-accent-pink opacity-75 will-change-transform" />
      </div>
    </div>
  );
}
