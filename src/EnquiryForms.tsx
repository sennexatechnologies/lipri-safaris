import { useEffect, useId, useState, type FormEvent } from "react";
import { vehicles } from "./content";
import Icon from "./Icon";
import { siteLink, whatsappLink } from "./links";

const fieldNames = ["pickup", "dropoff", "pickupAt", "returnAt", "vehicle"] as const;
type Trip = Partial<Record<(typeof fieldNames)[number], string>>;
const tripDraftKey = "lipri:trip-enquiry";

function getTripDraft(): Trip {
  const query = new URLSearchParams(window.location.search);
  const vehicle = query.get("vehicle");
  if (vehicle && vehicles.some(({ slug }) => slug === vehicle)) return { vehicle };
  if (query.get("draft") !== "1") return {};
  try {
    const data = JSON.parse(sessionStorage.getItem(tripDraftKey) ?? "{}") as unknown;
    if (!data || typeof data !== "object") return {};
    const record = data as Record<string, unknown>;
    return Object.fromEntries(
      fieldNames.flatMap((name) =>
        typeof record[name] === "string" ? [[name, record[name]]] : [],
      ),
    );
  } catch {
    return {};
  }
}

function dataValue(data: FormData, name: string) {
  return String(data.get(name) ?? "").trim();
}

function nairobiNow() {
  return new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString().slice(0, 16);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-KE", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Nairobi",
  }).format(new Date(`${value.slice(0, 16)}:00+03:00`));
}

function validateTrip(form: HTMLFormElement, data: FormData) {
  const pickupAt = dataValue(data, "pickupAt");
  const returnAt = dataValue(data, "returnAt");
  const pickupInput = form.elements.namedItem("pickupAt") as HTMLInputElement;
  const returnInput = form.elements.namedItem("returnAt") as HTMLInputElement;
  if (pickupAt < nairobiNow()) {
    pickupInput.setCustomValidity("Choose a pickup date and time that has not passed in Nairobi.");
    pickupInput.reportValidity();
    return false;
  }
  if (returnAt <= pickupAt) {
    returnInput.setCustomValidity("Return must be after pickup.");
    returnInput.reportValidity();
    return false;
  }
  return true;
}

function TripFields({ initial = {}, compact = false }: { initial?: Trip; compact?: boolean }) {
  const id = useId();
  const minDate = nairobiNow();
  const clearDateErrors = (event: FormEvent<HTMLInputElement>) => {
    const form = event.currentTarget.form;
    for (const name of ["pickupAt", "returnAt"]) {
      const field = form?.elements.namedItem(name) as HTMLInputElement | null;
      field?.setCustomValidity("");
    }
  };

  return (
    <>
      <label className="field" htmlFor={`${id}-pickup`}>
        <span>Pickup location</span>
        <span className="input-wrap">
          <Icon name="location" />
          <input
            id={`${id}-pickup`}
            name="pickup"
            placeholder="Enter location"
            required
            pattern={".*\\S.*"}
            maxLength={100}
            defaultValue={initial.pickup}
          />
        </span>
      </label>
      <label className="field" htmlFor={`${id}-return`}>
        <span>Return location</span>
        <span className="input-wrap">
          <Icon name="location" />
          <input
            id={`${id}-return`}
            name="dropoff"
            placeholder="Enter location"
            required
            pattern={".*\\S.*"}
            maxLength={100}
            defaultValue={initial.dropoff}
          />
        </span>
      </label>
      <label className="field" htmlFor={`${id}-from`}>
        <span>Pickup date &amp; time</span>
        <span className="input-wrap date-input">
          <input
            id={`${id}-from`}
            name="pickupAt"
            type="datetime-local"
            required
            min={minDate}
            defaultValue={initial.pickupAt}
            onInput={clearDateErrors}
          />
        </span>
      </label>
      <label className="field" htmlFor={`${id}-to`}>
        <span>Return date &amp; time</span>
        <span className="input-wrap date-input">
          <input
            id={`${id}-to`}
            name="returnAt"
            type="datetime-local"
            required
            min={minDate}
            defaultValue={initial.returnAt}
            onInput={clearDateErrors}
          />
        </span>
      </label>
      <label className={`field${compact ? "" : " form-wide"}`} htmlFor={`${id}-vehicle`}>
        <span>Vehicle preference</span>
        <span className="input-wrap select-wrap">
          <Icon name="car" />
          <select id={`${id}-vehicle`} name="vehicle" defaultValue={initial.vehicle ?? ""}>
            <option value="">Any vehicle</option>
            {vehicles.map(({ slug, name }) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
          </select>
          <Icon name="chevron" />
        </span>
      </label>
    </>
  );
}

export function QuickBooking() {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!validateTrip(event.currentTarget, data)) return;
    const trip = Object.fromEntries(fieldNames.map((name) => [name, dataValue(data, name)]));
    try {
      sessionStorage.setItem(tripDraftKey, JSON.stringify(trip));
    } catch {
      // The booking form remains available when browser storage is disabled.
    }
    window.location.assign(siteLink("/booking?draft=1"));
  };
  return (
    <section
      className="quick-booking container"
      id="plan-your-ride"
      aria-labelledby="quick-booking-title"
    >
      <div className="quick-booking-inner">
        <div className="quick-title">
          <span>
            <Icon name="calendar" />
          </span>
          <h2 id="quick-booking-title">Plan Your Ride</h2>
          <p>All times in Nairobi (EAT)</p>
        </div>
        <form className="quick-form" onSubmit={submit}>
          <TripFields compact />
          <button className="button button-gold" type="submit">
            Check Availability <Icon name="arrow" />
          </button>
        </form>
      </div>
    </section>
  );
}

function validPhone(form: HTMLFormElement, phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (/^\+?[\d\s().-]+$/.test(phone) && digits.length >= 7 && digits.length <= 15) return true;
  const input = form.elements.namedItem("phone") as HTMLInputElement;
  input.setCustomValidity("Enter a valid phone number, with country code if applicable.");
  input.reportValidity();
  return false;
}

function ContactFields({ booking }: { booking: boolean }) {
  return (
    <>
      <label className="field">
        <span>Full name</span>
        <input
          name="name"
          autoComplete="name"
          placeholder="Your full name"
          required
          maxLength={100}
          pattern={".*\\S.*"}
        />
      </label>
      <label className="field">
        <span>Phone number</span>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+254…"
          required
          maxLength={32}
          onInput={(event) => event.currentTarget.setCustomValidity("")}
        />
      </label>
      <label className="field form-wide">
        <span>Email address{!booking && <small> (optional)</small>}</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required={booking}
          maxLength={120}
        />
      </label>
    </>
  );
}

export function EnquiryForm({ booking = false }: { booking?: boolean }) {
  const [initial] = useState(() => (booking ? getTripDraft() : {}));
  const [handoff, setHandoff] = useState("");
  useEffect(() => {
    if (!booking || new URLSearchParams(window.location.search).get("draft") !== "1") return;
    try {
      sessionStorage.removeItem(tripDraftKey);
    } catch {
      /* Unavailable browser storage. */
    }
  }, [booking]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = dataValue(data, "name");
    const phone = dataValue(data, "phone");
    const email = dataValue(data, "email");
    const message = dataValue(data, "message");
    if (!validPhone(event.currentTarget, phone)) return;
    if (booking && !validateTrip(event.currentTarget, data)) return;
    const vehicle = vehicles.find(({ slug }) => slug === dataValue(data, "vehicle"));
    const lines = [
      `Hello LIPRI SAFARIS, I’d like to ${booking ? "request a vehicle hire booking" : "make a vehicle hire enquiry"}.`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      ...(email ? [`Email: ${email}`] : []),
      ...(booking
        ? [
            `Vehicle preference: ${vehicle?.name ?? "Any vehicle"}`,
            `Pickup: ${dataValue(data, "pickup")} — ${formatDate(dataValue(data, "pickupAt"))} EAT`,
            `Return: ${dataValue(data, "dropoff")} — ${formatDate(dataValue(data, "returnAt"))} EAT`,
          ]
        : []),
      ...(message ? [`${booking ? "Additional requirements" : "Enquiry"}: ${message}`] : []),
    ];
    const url = whatsappLink(lines.join("\n"));
    setHandoff(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      className="enquiry-form"
      onSubmit={submit}
      onChange={() => {
        if (handoff) setHandoff("");
      }}
    >
      <div className="form-grid">
        {booking && (
          <h2 className="form-wide form-step-title">
            <span>01</span> Your details
          </h2>
        )}
        <ContactFields booking={booking} />
        {booking && (
          <>
            <div className="form-wide form-step-heading">
              <h2 className="form-step-title">
                <span>02</span> Your journey
              </h2>
              <p>Dates and times are in Nairobi (EAT).</p>
            </div>
            <TripFields initial={initial} />
          </>
        )}
        <label className="field form-wide">
          <span>
            {booking ? "Additional requirements" : "How can we help?"}
            {booking && <small> (optional)</small>}
          </span>
          <textarea
            name="message"
            placeholder={
              booking ? "Tell us anything else we should know." : "Tell us what you need."
            }
            rows={4}
            maxLength={600}
            required={!booking}
            onInput={(event) => {
              const field = event.currentTarget;
              field.setCustomValidity(
                !booking && field.value !== "" && !field.value.trim()
                  ? "Enter a message for LIPRI SAFARIS."
                  : "",
              );
            }}
          />
        </label>
      </div>
      <p className="form-note">
        Your details are included in a WhatsApp draft only when you continue. Review the message
        before sending it.{booking && " A request is not a confirmed reservation."}
      </p>
      <button className="button button-gold" type="submit">
        <Icon name="whatsapp" /> Continue to WhatsApp
      </button>
      <div aria-live="polite">
        {handoff && (
          <div className="form-feedback">
            <Icon name="check" />
            <div>
              <strong>Your message is ready.</strong>
              <p>
                Tap Send in WhatsApp to share your {booking ? "booking request" : "enquiry"} with
                LIPRI SAFARIS.{booking && " Wait for their reply to confirm your reservation."}
              </p>
              <a className="text-link" href={handoff} target="_blank" rel="noopener noreferrer">
                Open WhatsApp again <Icon name="upRight" />
              </a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
