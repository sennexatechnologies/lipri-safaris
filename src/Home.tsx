import { useState } from "react";
import { business, vehicles } from "./content";
import { QuickBooking } from "./EnquiryForms";
import Icon, { type IconName } from "./Icon";
import { bookingLink, photo, siteLink } from "./links";
import {
  ButtonLink,
  CategoryFilters,
  JourneyCTA,
  Kicker,
  Stars,
  TrustStrip,
  VehicleCard,
  VehicleEmpty,
  type CategoryFilter,
} from "./SiteUI";

const benefits: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "shield",
    title: "Reliable Vehicles",
    text: "Start your journey with confidence in a well-maintained vehicle.",
  },
  {
    icon: "users",
    title: "Customer-Focused Service",
    text: "Helpful guidance and a rental experience built around your convenience.",
  },
  {
    icon: "chat",
    title: "Flexible Enquiries",
    text: "Tell us your plans and discuss what works for your dates and requirements.",
  },
  {
    icon: "clock",
    title: "Convenient Availability",
    text: "Reach the team around the clock when you need to discuss a hire.",
  },
];

const steps = [
  {
    title: "Choose Your Ride",
    text: "Explore vehicle options and select the one that best suits your plans.",
  },
  {
    title: "Send Your Booking Request",
    text: "Share your travel dates, preferred vehicle and rental requirements.",
  },
  {
    title: "Confirm and Hit the Road",
    text: "Wait for confirmation, then arrange the handover directly with LIPRI SAFARIS.",
  },
];

export function Benefits() {
  return (
    <section className="section benefits-section">
      <div className="container">
        <Kicker>The LIPRI difference</Kicker>
        <h2>BUILT AROUND YOU.</h2>
        <div className="benefit-grid">
          {benefits.map(({ icon, title, text }) => (
            <article className="benefit-card" key={title}>
              <Icon name={icon} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <picture className="hero-photo">
        <source media="(max-width: 620px)" srcSet={photo("nairobi-hero-mobile.webp")} />
        <img
          src={photo("nairobi-hero.webp")}
          alt="Graphite SUV on a gravel road in a Kenyan savanna at sunset"
          width="1536"
          height="864"
          fetchPriority="high"
        />
      </picture>
      <div className="container hero-inner">
        <div className="hero-content">
          <Kicker>Premium car hire · Nairobi, Kenya</Kicker>
          <h1 id="hero-title">
            THE ROAD
            <br />
            <em>IS YOURS.</em>
          </h1>
          <p>
            Discover reliable, comfortable and convenient car hire with LIPRI SAFARIS. Wherever your
            next journey takes you, start it with confidence.
          </p>
          <div className="button-group">
            <ButtonLink href={siteLink("/fleet")}>Explore Our Fleet</ButtonLink>
            <ButtonLink href="#plan-your-ride" variant="outline">
              Book Your Ride
            </ButtonLink>
          </div>
        </div>
        <span className="hero-caption">
          <i /> THE FREEDOM TO GO FURTHER
        </span>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="section intro">
      <div className="container split">
        <div className="intro-text">
          <Kicker>The LIPRI SAFARIS experience</Kicker>
          <h2>
            MORE THAN
            <br /> JUST A RIDE<span className="gold">.</span>
          </h2>
          <p>
            A rental isn’t just about getting from one place to another. It’s about knowing the
            vehicle is ready for the journey, enjoying the drive, and having a team you can reach
            when you need them.
          </p>
          <p>
            From everyday mobility to unforgettable journeys, discover a better way to move with
            LIPRI SAFARIS, a trusted car rental choice in Nairobi.
          </p>
          <a className="text-link" href={siteLink("/about")}>
            Get to Know Us <Icon name="arrow" />
          </a>
        </div>
        <figure className="editorial-image">
          <img
            src={photo("rift-valley-road.webp")}
            alt="An SUV looking out over a winding road in Kenya’s Rift Valley landscape"
            width="1250"
            height="833"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <Icon name="compass" /> YOUR JOURNEY. YOUR FREEDOM. OUR DRIVE.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function FleetShowcase() {
  const [category, setCategory] = useState<CategoryFilter>("All Vehicles");
  const shown = vehicles
    .filter((vehicle) => category === "All Vehicles" || vehicle.category === category)
    .slice(0, 3);
  return (
    <section className="section fleet-showcase" id="fleet-showcase">
      <div className="container">
        <div className="section-heading">
          <div>
            <Kicker>The collection</Kicker>
            <h2>
              FIND YOUR PERFECT DRIVE<span className="gold">.</span>
            </h2>
            <p>Explore sample vehicles and tell us what works for your journey.</p>
          </div>
          <ButtonLink href={siteLink("/fleet")} variant="outline">
            View Full Fleet
          </ButtonLink>
        </div>
        <CategoryFilters value={category} onChange={setCategory} />
        <div className="vehicle-grid" aria-live="polite">
          {shown.length ? (
            shown.map((vehicle) => <VehicleCard key={vehicle.slug} vehicle={vehicle} />)
          ) : (
            <VehicleEmpty onClear={() => setCategory("All Vehicles")} />
          )}
        </div>
        <p className="catalogue-note">
          <Icon name="image" /> Photos are illustrative. Confirm the exact vehicle, specifications,
          rate and availability with our team.
        </p>
      </div>
    </section>
  );
}

function CustomerExperience() {
  return (
    <section className="section customer-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <Kicker>Customer experience</Kicker>
            <h2>
              TRUST THAT GOES
              <br /> THE DISTANCE<span className="gold">.</span>
            </h2>
          </div>
          <a className="text-link" href={business.maps} target="_blank" rel="noopener noreferrer">
            Read Google Reviews <Icon name="upRight" />
          </a>
        </div>
        <div className="review-grid">
          <div className="rating-card">
            <Stars />
            <strong>
              {business.rating}
              <span> / 5</span>
            </strong>
            <p>Google rating · {business.reviews} customer reviews</p>
          </div>
          <div className="review-card">
            <Icon name="shield" />
            <h3>Vehicles you can rely on</h3>
            <p>
              Customers highlight well-maintained vehicles and share positive experiences with Mazda
              models, the Nissan X-Trail and the Toyota Land Cruiser.
            </p>
          </div>
          <div className="review-card">
            <Icon name="check" />
            <h3>A smooth experience</h3>
            <p>
              Helpful service and straightforward rental and return experiences are recurring themes
              in customer feedback.
            </p>
          </div>
        </div>
        <p className="catalogue-note">
          Feedback themes are summarised from the supplied business information, not quoted
          testimonials.
        </p>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section process-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <Kicker>Simple from the start</Kicker>
            <h2>
              HOW IT WORKS<span className="gold">.</span>
            </h2>
          </div>
          <ButtonLink href={bookingLink()} variant="dark">
            Start Your Enquiry
          </ButtonLink>
        </div>
        <ol className="step-grid">
          {steps.map(({ title, text }, index) => (
            <li key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <QuickBooking />
      <TrustStrip />
      <Intro />
      <FleetShowcase />
      <CustomerExperience />
      <Benefits />
      <HowItWorks />
      <JourneyCTA />
    </>
  );
}
