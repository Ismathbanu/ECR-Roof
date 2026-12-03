import './LogoCarousel.css';

export default function LogoCarousel({ logos, label }) {
  return (
    <div className="logo-carousel-container" role="region" aria-label={label} tabIndex={0}>
      <div className="logo-carousel-track">
        {[...logos, ...logos].map(({ name, image }, index) => {
          const clone = index >= logos.length;
          return (
            <div className="logo-slide" key={`${name}-${index}`} aria-hidden={clone || undefined}>
              <div className="partner-logo-svg-wrap">
                <img src={`/profile/${image}.jpg`} alt={clone ? '' : name} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
