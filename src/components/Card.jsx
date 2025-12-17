const Card = ({ title, description, ctaText, ctaHref, icon }) => (
  <div className="group bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30 transition-all duration-300 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-1 bg-[var(--brand-yellow)] group-hover:bg-black transition-colors duration-300"></div>
    <div className="mb-5">
      <div className="w-16 h-16 bg-[var(--brand-yellow)]/20 flex items-center justify-center rounded-xl mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-[var(--brand-dark)] mb-2">{title}</h3>
    </div>
    <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
    <a href={ctaHref} className="inline-block px-5 py-2.5 rounded-md bg-[var(--brand-yellow)] text-[var(--brand-dark)] font-semibold hover:bg-yellow-300 transition">
      {ctaText}
    </a>
  </div>
);

export default Card;