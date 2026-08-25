interface AdSlotProps {
  placement?: "top" | "between-sections" | "bottom";
}

/**
 * AdSlot component - placeholder for future ad integration
 * Currently renders a subtle placeholder that can be easily replaced with Google AdSense
 */
export function AdSlot({ placement = "between-sections" }: AdSlotProps) {
  // In production, this would render actual ad code
  // For now, show a subtle placeholder in development
  
  if (process.env.NODE_ENV === "production") {
    // Return null in production until ads are configured
    return null;
  }

  const getContainerClasses = () => {
    switch (placement) {
      case "top":
        return "my-8";
      case "between-sections":
        return "my-12";
      case "bottom":
        return "mt-12 mb-8";
      default:
        return "my-8";
    }
  };

  return (
    <div className={getContainerClasses()}>
      <div className="w-full h-24 bg-zinc-100 border border-zinc-200 border-dashed rounded-lg flex items-center justify-center">
        <span className="text-xs text-zinc-400">Ad slot ({placement})</span>
      </div>
    </div>
  );
}
