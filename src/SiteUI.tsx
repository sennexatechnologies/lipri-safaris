import { useEffect, useState, type ReactNode } from "react";
import { business, categories, type Category, type Vehicle } from "./content";
import Icon, { type IconName } from "./Icon";
import { bookingLink, photo, siteLink, vehicleWhatsApp, whatsappLink } from "./links";

const navigation = [
  ["Home", "/"],
  ["Our Fleet", "/fleet"],
  ["About Us", "/about"],
  ["Contact", "/contact"],
];

export function Brand() {
  return (
    <a className="brand" href={siteLink("/")} aria-label="LIPRI SAFARIS home">
      <svg width="38" height="38" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M22 1.8 42.2 22 22 42.2 1.8 22 22 1.8Z" stroke="currentColor" strokeWidth="1.35" />
        <path
          d="m9.8 26.9 8.5-10 4.3 5.2 4.6-6.9 7 11.7H9.8Z"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinejoin="round"
        />
        <path d="M16.5 31.5h11" stroke="currentColor" strokeWidth="1.35" />
      </svg>
      <span>
        <strong>LIPRI</strong>
        <small>SAFARIS</small>
      </span>
    </a>
  );
}

export function Header({ route }: { route: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      document.getElementById("menu-toggle")?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>
            <Icon name="location" /> Nairobi, Kenya
          </span>
          <div>
            <span className="utility-hours">
              <Icon name="clock" /> Open 24 Hours
            </span>
            <a href={business.telephone}>
              <Icon name="phone" /> {business.phone}
            </a>
          </div>
        </div>
      </div>
      <div className="container navbar">
        <Brand />
        <button
          id="menu-toggle"
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav
          id="site-navigation"
          aria-label="Main navigation"
          className={open ? "site-nav is-open" : "site-nav"}
        >
          {navigation.map(([label, href]) => {
            const active = route === href || (href === "/fleet" && route.startsWith("/fleet/"));
            return (
              <a key={href} href={siteLink(href)} aria-current={active ? "page" : undefined}>
                {label}
              </a>
            );
          })}
          <a href={bookingLink()} className="button button-gold nav-mobile-cta">
            Book Your Ride <Icon name="arrow" />
          </a>
        </nav>
        <a href={bookingLink()} className="button button-gold nav-cta">
          Book Your Ride <Icon name="arrow" />
        </a>
      </div>
    </header>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="kicker">
      <span />
      {children}
    </p>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "gold",
  icon = "arrow",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "outline" | "dark";
  icon?: IconName;
  external?: boolean;
}) {
  return (
    <a
      className={`button button-${variant}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
      <Icon name={icon} />
    </a>
  );
}

export function Stars() {
  return (
    <span className="stars" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <Icon key={index} name="star" />
      ))}
    </span>
  );
}

const indicators: { icon: IconName; value: string; label: string }[] = [
  { icon: "star", value: `${business.rating}/5`, label: "Google Rating" },
  { icon: "chat", value: String(business.reviews), label: "Customer Reviews" },
  { icon: "clock", value: "24 Hours", label: "Business Operations" },
];

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="LIPRI SAFARIS at a glance">
      <div className="container trust-grid">
        {indicators.map(({ icon, value, label }) => (
          <div className="trust-item" key={label}>
            <span className="trust-icon">
              <Icon name={icon} />
            </span>
            <div>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export type CategoryFilter = Category | "All Vehicles";

export function CategoryFilters({
  value,
  onChange,
}: {
  value: CategoryFilter;
  onChange: (value: CategoryFilter) => void;
}) {
  return (
    <div className="category-filters" role="group" aria-label="Filter by vehicle category">
      {(["All Vehicles", ...categories] as const).map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={value === category}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const details = siteLink(`/fleet/${vehicle.slug}`);
  const specs: { icon: IconName; label: string; value?: string }[] = [
    { icon: "users", label: "Seats", value: vehicle.passengers },
    { icon: "gear", label: "Transmission", value: vehicle.transmission },
    { icon: "fuel", label: "Fuel", value: vehicle.fuel },
  ];
  return (
    <article className="vehicle-card">
      <a href={details} className="vehicle-image-link" aria-label={`View ${vehicle.name} details`}>
        <img
          src={photo(vehicle.images[0].file)}
          alt={vehicle.images[0].alt}
          width="596"
          height="430"
          loading="lazy"
          decoding="async"
        />
        {vehicle.illustrative && <span className="image-badge">Illustrative model</span>}
      </a>
      <div className="vehicle-body">
        <span className="micro-label">{vehicle.category}</span>
        <h3>
          <a href={details}>{vehicle.name}</a>
        </h3>
        <dl className="vehicle-specs">
          {specs.map(({ icon, label, value }) => (
            <div key={label}>
              <dt>
                <Icon name={icon} />
                {label}
              </dt>
              <dd>{value || "On enquiry"}</dd>
            </div>
          ))}
        </dl>
        <div className="vehicle-rate">
          <span>{vehicle.rate ? `${vehicle.rate} / day` : "Rate on enquiry"}</span>
          <span>
            <i /> Check availability
          </span>
        </div>
        <div className="vehicle-actions">
          <a href={details} className="text-link">
            View Details <Icon name="arrow" />
          </a>
          <a
            className="button button-outline"
            href={vehicleWhatsApp(vehicle.name)}
            aria-label={`Enquire about ${vehicle.name} on WhatsApp`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" /> Enquire
          </a>
        </div>
      </div>
    </article>
  );
}

export function VehicleEmpty({ onClear }: { onClear: () => void }) {
  return (
    <div className="vehicle-empty">
      <Icon name="car" />
      <h3>No sample vehicles match.</h3>
      <p>We can still help you find the right option. Ask us what’s available for your dates.</p>
      <div className="button-group">
        <button className="button button-outline" type="button" onClick={onClear}>
          Clear Filters
        </button>
        <ButtonLink href={whatsappLink()} external icon="whatsapp">
          Ask on WhatsApp
        </ButtonLink>
      </div>
    </div>
  );
}

export function JourneyCTA() {
  return (
    <section className="journey-cta">
      <img src={photo("nairobi-hero.webp")} alt="" loading="lazy" decoding="async" />
      <div className="container journey-cta-inner">
        <Kicker>Make it your journey</Kicker>
        <h2>
          YOUR NEXT JOURNEY
          <br className="desktop-break" /> STARTS HERE.
        </h2>
        <p>
          Whether it’s a business engagement, a weekend getaway or your next adventure, let LIPRI
          SAFARIS help you get there.
        </p>
        <div className="button-group">
          <ButtonLink href={siteLink("/fleet")}>Find Your Ride</ButtonLink>
          <ButtonLink href={whatsappLink()} variant="outline" icon="whatsapp" external>
            Chat With Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Brand />
          <p>
            Your journey. Your freedom. Our drive.
            <br />
            Car hire in Nairobi, Kenya.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          {navigation.map(([label, href]) => (
            <a key={href} href={siteLink(href)}>
              {label}
            </a>
          ))}
        </div>
        <div>
          <h2>Get in touch</h2>
          <a href={business.telephone}>{business.phone}</a>
          <a href={business.directions} target="_blank" rel="noopener noreferrer">
            {business.street}, {business.city}
          </a>
          <span>{business.hours}</span>
        </div>
        <div>
          <h2>Plan your ride</h2>
          <a href={bookingLink()}>
            Request a booking <Icon name="arrow" />
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp <Icon name="upRight" />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} LIPRI SAFARIS.</span>
        <span>NAIROBI, KENYA</span>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with LIPRI SAFARIS on WhatsApp"
    >
      <Icon name="whatsapp" />
    </a>
  );
}
