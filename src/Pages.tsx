import { useState, type ReactNode } from "react";
import { business, vehicles, type Vehicle } from "./content";
import { EnquiryForm } from "./EnquiryForms";
import { Benefits } from "./Home";
import Icon, { type IconName } from "./Icon";
import { bookingLink, photo, siteLink, vehicleWhatsApp, whatsappLink } from "./links";
import {
  ButtonLink,
  CategoryFilters,
  JourneyCTA,
  Kicker,
  TrustStrip,
  VehicleCard,
  VehicleEmpty,
  type CategoryFilter,
} from "./SiteUI";

function PageIntro({
  kicker,
  title,
  children,
  image,
}: {
  kicker: string;
  title: string;
  children: ReactNode;
  image?: string;
}) {
  return (
    <section className={`page-intro${image ? " page-intro-media" : ""}`}>
      {image && <img src={photo(image)} alt="" fetchPriority="high" />}
      <div className="container">
        <Kicker>{kicker}</Kicker>
        <h1>
          {title}
          <em>.</em>
        </h1>
        <p>{children}</p>
      </div>
    </section>
  );
}

export function FleetPage() {
  const [category, setCategory] = useState<CategoryFilter>("All Vehicles");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const matches = vehicles.filter(
    (vehicle) =>
      (category === "All Vehicles" || category === vehicle.category) &&
      `${vehicle.name} ${vehicle.category}`.toLowerCase().includes(search),
  );
  return (
    <>
      <PageIntro kicker="The vehicle collection" title="FIND YOUR DRIVE" image="nairobi-hero.webp">
        Start with a vehicle that suits your plans. Then ask our team what’s currently available in
        Nairobi.
      </PageIntro>
      <section className="section fleet-catalogue">
        <div className="container">
          <div className="catalogue-controls">
            <CategoryFilters value={category} onChange={setCategory} />
            <label className="catalogue-search">
              <Icon name="search" />
              <span className="sr-only">Search by vehicle name or category</span>
              <input
                type="search"
                placeholder="Search vehicles"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          </div>
          <p className="catalogue-note" role="status">
            {matches.length} {matches.length === 1 ? "vehicle" : "vehicles"} shown · Illustrative
            catalogue, not live availability
          </p>
          <div className="vehicle-grid">
            {matches.length ? (
              matches.map((vehicle) => <VehicleCard key={vehicle.slug} vehicle={vehicle} />)
            ) : (
              <VehicleEmpty
                onClear={() => {
                  setCategory("All Vehicles");
                  setQuery("");
                }}
              />
            )}
          </div>
        </div>
      </section>
      <JourneyCTA />
    </>
  );
}

export function VehiclePage({ vehicle }: { vehicle: Vehicle }) {
  const [index, setIndex] = useState(0);
  const current = vehicle.images[index];
  const specs = [
    ["Category", vehicle.category],
    ["Passenger capacity", vehicle.passengers ?? "Confirm with the team"],
    ["Transmission", vehicle.transmission ?? "Confirm with the team"],
    ["Fuel type", vehicle.fuel ?? "Confirm with the team"],
    ["Daily rate", vehicle.rate ?? "Request a quote"],
    ["Availability", "Confirm for your dates"],
  ];
  const move = (direction: number) =>
    setIndex((value) => (value + direction + vehicle.images.length) % vehicle.images.length);
  return (
    <section className="section detail-section">
      <div className="container">
        <a className="text-link detail-back" href={siteLink("/fleet")}>
          <Icon name="left" /> Back to Our Fleet
        </a>
        <div className="detail-grid">
          <div className="gallery" aria-label={`${vehicle.name} gallery`}>
            <div className="gallery-photo">
              <img
                src={photo(current.file)}
                alt={current.alt}
                width="596"
                height="430"
                fetchPriority="high"
              />
              {vehicle.illustrative && <span className="image-badge">Illustrative imagery</span>}
              {vehicle.images.length > 1 && (
                <div className="gallery-arrows">
                  <button type="button" aria-label="Previous photo" onClick={() => move(-1)}>
                    <Icon name="left" />
                  </button>
                  <button type="button" aria-label="Next photo" onClick={() => move(1)}>
                    <Icon name="right" />
                  </button>
                </div>
              )}
            </div>
            <div className="gallery-thumbs" aria-label="Choose a photo">
              {vehicle.images.map((image, photoIndex) => (
                <button
                  type="button"
                  key={image.file}
                  aria-label={`Show photo ${photoIndex + 1}: ${image.alt}`}
                  aria-pressed={index === photoIndex}
                  onClick={() => setIndex(photoIndex)}
                >
                  <img src={photo(image.file)} alt="" width="120" height="86" />
                </button>
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              Photo {index + 1} of {vehicle.images.length}: {current.alt}
            </p>
          </div>
          <div className="detail-content">
            <Kicker>{vehicle.category}</Kicker>
            <h1>{vehicle.name}</h1>
            <p>{vehicle.description}</p>
            <dl className="detail-specs">
              {specs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="button-group">
              <ButtonLink href={bookingLink(vehicle.slug)}>Request This Vehicle</ButtonLink>
              <ButtonLink
                href={vehicleWhatsApp(vehicle.name)}
                variant="outline"
                icon="whatsapp"
                external
              >
                Enquire on WhatsApp
              </ButtonLink>
            </div>
            <p className="catalogue-note">
              Please confirm your exact vehicle and its specifications before booking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const contactItems: {
  icon: IconName;
  label: string;
  text: string;
  href?: string;
  external?: boolean;
}[] = [
  { icon: "phone", label: "Call us", text: business.phone, href: business.telephone },
  {
    icon: "whatsapp",
    label: "WhatsApp",
    text: "Start a conversation",
    href: whatsappLink(),
    external: true,
  },
  {
    icon: "location",
    label: "Find us",
    text: `${business.street}, ${business.city}, ${business.country}`,
    href: business.directions,
    external: true,
  },
  { icon: "clock", label: "Business hours", text: `${business.hours}, every day` },
];

function ContactInfo({ booking }: { booking: boolean }) {
  const items = booking ? contactItems.slice(0, 2) : contactItems;
  return (
    <aside className="contact-info">
      <Kicker>{booking ? "Need a hand?" : "Nairobi, Kenya"}</Kicker>
      <h2>{booking ? "TALK TO OUR TEAM." : "FIND US IN NAIROBI."}</h2>
      <p>
        {booking
          ? "If your dates are flexible or you’re not sure which vehicle to choose, call or WhatsApp us. We’re open 24 hours."
          : "Reach us by phone or WhatsApp, or get directions to our Nairobi location."}
      </p>
      <div className="contact-items">
        {items.map(({ icon, label, text, href, external }) => (
          <div className="contact-item" key={label}>
            <span className="trust-icon">
              <Icon name={icon} />
            </span>
            <div>
              <strong>{label}</strong>
              {href ? (
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  {text}
                  {external && <Icon name="upRight" />}
                </a>
              ) : (
                <span>{text}</span>
              )}
            </div>
          </div>
        ))}
      </div>
      {!booking && (
        <ButtonLink href={business.directions} variant="outline" icon="upRight" external>
          Get Google Maps Directions
        </ButtonLink>
      )}
    </aside>
  );
}

export function EnquiryPage({ booking = false }: { booking?: boolean }) {
  return (
    <>
      <PageIntro
        kicker={booking ? "Plan your ride" : "Let’s talk"}
        title={booking ? "REQUEST YOUR RIDE" : "GET IN TOUCH"}
      >
        {booking
          ? "Tell us what you need and send your request on WhatsApp. Our team will confirm vehicle availability, rates and next steps directly."
          : "Have a question about car hire in Nairobi? Tell us how we can help, or reach the team directly by phone or WhatsApp."}
      </PageIntro>
      <section className="section enquiry-section">
        <div className="container enquiry-layout">
          <div className="enquiry-panel">
            {!booking && <h2>Send an enquiry</h2>}
            <EnquiryForm booking={booking} />
          </div>
          <ContactInfo booking={booking} />
        </div>
      </section>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About LIPRI SAFARIS"
        title="YOUR JOURNEY, WITHOUT LIMITS"
        image="rift-valley-road.webp"
      >
        Your journey. Your freedom. Our drive. Reliable, customer-focused car hire in Nairobi,
        Kenya.
      </PageIntro>
      <TrustStrip />
      <section className="section intro">
        <div className="container split">
          <div className="intro-text">
            <Kicker>Our approach</Kicker>
            <h2>
              THE BETTER WAY TO MOVE<span className="gold">.</span>
            </h2>
            <p>
              Choosing a rental vehicle should feel straightforward. We focus on well-maintained
              vehicles, clear communication and helpful service so you can concentrate on where
              you’re going.
            </p>
            <p>
              Whatever brings you to Nairobi, tell us a little about your plans. We’ll discuss
              suitable vehicle options, current rates and the practical details before you confirm.
            </p>
            <ButtonLink href={bookingLink()}>Plan Your Ride</ButtonLink>
          </div>
          <figure className="editorial-image">
            <img
              src={photo("nairobi-hero.webp")}
              alt="Illustrative SUV on an open Kenyan road at sunset"
              width="1536"
              height="864"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <Icon name="compass" /> THE FREEDOM TO GO FURTHER
            </figcaption>
          </figure>
        </div>
      </section>
      <Benefits />
      <JourneyCTA />
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageIntro kicker="404 · Page not found" title="OFF THE BEATEN PATH">
        We couldn’t find that page. Head back to the homepage or explore our vehicle options.
      </PageIntro>
      <div className="container not-found-actions button-group">
        <ButtonLink href={siteLink("/fleet")}>Explore Our Fleet</ButtonLink>
        <ButtonLink variant="outline" href={siteLink("/")}>
          Back Home
        </ButtonLink>
      </div>
    </>
  );
}
