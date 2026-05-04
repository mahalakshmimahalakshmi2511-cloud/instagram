const SectionHeading = ({ label, title, align = "center" }) => {
  const alignClasses = align === "left" ? "text-left md:text-left" : "text-center";
  const lineAlignment = align === "left" ? "md:mx-0" : "mx-auto";

  return (
    <div className={`mb-16 ${alignClasses}`}>
      <p className="text-sm uppercase tracking-[0.3em] text-green-400 mb-3">
        {label}
      </p>
      <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
        {title}
      </h2>
      <div className={`h-1 w-20 bg-gradient-to-r from-green-400 to-cyan-400 mt-5 ${lineAlignment}`} />
    </div>
  );
};

export default SectionHeading;
