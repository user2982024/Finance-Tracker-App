function Spinner({
  size = "md",
  color = "primary",
  label = "Loading...",
  className = "",
}) {
  const sizes = {
    xs: "h-4 w-4 border-2",
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-[3px]",
    lg: "h-10 w-10 border-4",
    xl: "h-14 w-14 border-4",
  };

  const colors = {
    primary: "border-primary/20 border-t-primary",
    white: "border-white/30 border-t-white",
    muted: "border-muted/20 border-t-muted",
  };

  return (
    <span
      role="status"
      aria-label={label}
      className={`
        inline-block shrink-0
        animate-spin rounded-full
        ${sizes[size] || sizes.md}
        ${colors[color] || colors.primary}
        ${className}
      `}
    >
      <span className="sr-only">{label}</span>
    </span>
  );
}

export default Spinner;