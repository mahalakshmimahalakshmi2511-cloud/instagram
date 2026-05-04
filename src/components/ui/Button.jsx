const Button = ({ href, children, variant = "primary", className = "", ...props }) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-2xl font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400";

  const variants = {
    primary:
      "bg-gradient-to-r from-green-500 to-cyan-500 text-black shadow-lg shadow-green-500/20 hover:shadow-xl hover:shadow-green-500/30",
    secondary:
      "border border-white/20 bg-white/5 text-white hover:bg-white/10",
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
