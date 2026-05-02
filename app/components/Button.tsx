
export const Button = ({ children, variant = 'primary', className = '', onClick }: any) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-0.5";
  const variants = {
    primary: "bg-blue-900 text-white hover:bg-blue-800 shadow-lg hover:shadow-blue-900/30",
    secondary: "bg-amber-500 text-slate-900 hover:bg-amber-400 shadow-lg hover:shadow-amber-500/30",
    outline: "border-2 border-blue-900 text-blue-900 hover:bg-blue-50",
  };
  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`}>
      {children}
    </button>
  );
};