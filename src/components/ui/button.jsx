export function Button({ children, asChild, className, ...props }) {
  const Comp = asChild ? "a" : "button";
  return (
    <Comp
      className={`px-4 py-2 rounded-lg font-medium transition-colors ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}
