"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import {
  addDaysIso,
  compareIsoDates,
  getTodayIsoDate,
} from "@/lib/date-utils";
import {
  buildWhatsAppEnquiryMessage,
  buildWhatsAppEnquiryUrl,
  parseRoomPreferenceFromUrl,
  validateBookingEnquiry,
  type RoomPreference,
  type ValidationErrors,
} from "@/lib/whatsapp";
import { DatePicker } from "./DatePicker";

export function BookingForm() {
  const [guestName, setGuestName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [roomPreference, setRoomPreference] =
    useState<RoomPreference>("Regular Room");
  const [guestCount, setGuestCount] = useState("2");
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [agreedToPolicies, setAgreedToPolicies] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [minDate, setMinDate] = useState("");

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [previewMessage, setPreviewMessage] = useState<string>("");

  useEffect(() => {
    setMinDate(getTodayIsoDate());

    const syncRoomFromLocation = () => {
      const parsedRoom = parseRoomPreferenceFromUrl(
        window.location.search,
        window.location.hash,
      );
      if (parsedRoom) {
        setRoomPreference(parsedRoom);
      }
    };

    syncRoomFromLocation();

    const onRoomSelected = (event: Event) => {
      const customEvent = event as CustomEvent<RoomPreference>;
      if (
        customEvent.detail === "Regular Room" ||
        customEvent.detail === "Deluxe Room"
      ) {
        setRoomPreference(customEvent.detail);
      }
    };

    window.addEventListener("hashchange", syncRoomFromLocation);
    window.addEventListener("popstate", syncRoomFromLocation);
    window.addEventListener("homestay:select-room", onRoomSelected);
    return () => {
      window.removeEventListener("hashchange", syncRoomFromLocation);
      window.removeEventListener("popstate", syncRoomFromLocation);
      window.removeEventListener("homestay:select-room", onRoomSelected);
    };
  }, []);

  const handleCheckInChange = (nextCheckIn: string) => {
    setCheckInDate(nextCheckIn);
    if (checkOutDate && compareIsoDates(checkOutDate, nextCheckIn) <= 0) {
      setCheckOutDate("");
      setErrors((prev) => ({
        ...prev,
        checkInDate: undefined,
        checkOutDate: "Please select a check-out date after your check-in date.",
      }));
      return;
    }
    setErrors((prev) => ({ ...prev, checkInDate: undefined }));
  };

  const handleCheckOutChange = (nextCheckOut: string) => {
    setCheckOutDate(nextCheckOut);
    setErrors((prev) => ({ ...prev, checkOutDate: undefined }));
  };

  const minCheckOutDate = checkInDate
    ? addDaysIso(checkInDate, 1)
    : minDate
      ? addDaysIso(minDate, 1)
      : "";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const payload = {
      guestName,
      phoneNumber,
      checkInDate,
      checkOutDate,
      roomPreference,
      guestCount,
      additionalMessage,
      agreedToPolicies,
      honeypot,
    };

    const validationErrors = validateBookingEnquiry(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setWhatsappUrl(null);
      return;
    }

    setErrors({});
    const url = buildWhatsAppEnquiryUrl(payload);
    const formattedMessage = buildWhatsAppEnquiryMessage(payload);
    setWhatsappUrl(url);
    setPreviewMessage(formattedMessage);

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="lg:col-span-7 bg-surface-low border border-outline-variant rounded-md p-gutter-md sm:p-gutter-lg lg:p-gutter-xl">
      <div className="mb-gutter-md lg:mb-gutter-lg">
        <h3 className="font-headline text-headline-sm lg:text-headline-md text-on-surface">
          Send a Booking Enquiry
        </h3>
        <p className="font-body text-body-sm text-on-surface-muted mt-1">
          This form prepares a WhatsApp enquiry directly to Bhuwan Bhatt—no
          automated reservation or payment is taken here.
        </p>
      </div>

      {errors.form && (
        <div
          role="alert"
          className="mb-gutter-md p-3 rounded border border-error bg-error/10 text-error font-body text-body-sm"
        >
          {errors.form}
        </div>
      )}

      <form
        id="enquiry-form"
        noValidate
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
      >
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="company-website">Leave this field empty</label>
          <input
            id="company-website"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Guest Name */}
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="guest-name"
            className="font-label text-label-md text-on-surface"
          >
            Guest Name <span className="text-error">*</span>
          </label>
          <input
            id="guest-name"
            name="guestName"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Your full name"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            aria-invalid={Boolean(errors.guestName)}
            aria-describedby={errors.guestName ? "guest-name-error" : undefined}
            className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
          {errors.guestName && (
            <p
              id="guest-name-error"
              role="alert"
              className="font-body text-body-sm text-error"
            >
              {errors.guestName}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="guest-phone"
            className="font-label text-label-md text-on-surface"
          >
            Phone Number <span className="text-error">*</span>
          </label>
          <div className="relative flex items-center">
            <Phone
              aria-hidden="true"
              className="w-[18px] h-[18px] text-on-surface-muted absolute left-3 pointer-events-none"
            />
            <input
              id="guest-phone"
              name="phoneNumber"
              type="tel"
              required
              inputMode="tel"
              maxLength={25}
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              aria-invalid={Boolean(errors.phoneNumber)}
              aria-describedby={
                errors.phoneNumber ? "guest-phone-error" : undefined
              }
              className="w-full rounded border border-outline-variant bg-surface pl-10 pr-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
          {errors.phoneNumber && (
            <p
              id="guest-phone-error"
              role="alert"
              className="font-body text-body-sm text-error"
            >
              {errors.phoneNumber}
            </p>
          )}
        </div>

        {/* Check-in Date */}
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="checkin-date"
            className="font-label text-label-md text-on-surface"
          >
            Check-in Date <span className="text-error">*</span>
          </label>
          <DatePicker
            id="checkin-date"
            name="checkInDate"
            value={checkInDate}
            minDate={minDate}
            todayDate={minDate}
            placeholder="DD/MM/YYYY"
            required
            invalid={Boolean(errors.checkInDate)}
            describedBy={errors.checkInDate ? "checkin-date-error" : undefined}
            popoverAlign="left"
            onChange={handleCheckInChange}
          />
          {errors.checkInDate && (
            <p
              id="checkin-date-error"
              role="alert"
              className="font-body text-body-sm text-error"
            >
              {errors.checkInDate}
            </p>
          )}
        </div>

        {/* Check-out Date */}
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="checkout-date"
            className="font-label text-label-md text-on-surface"
          >
            Check-out Date <span className="text-error">*</span>
          </label>
          <DatePicker
            id="checkout-date"
            name="checkOutDate"
            value={checkOutDate}
            minDate={minCheckOutDate}
            todayDate={minDate}
            placeholder="DD/MM/YYYY"
            required
            invalid={Boolean(errors.checkOutDate)}
            describedBy={errors.checkOutDate ? "checkout-date-error" : undefined}
            popoverAlign="right"
            onChange={handleCheckOutChange}
          />
          {errors.checkOutDate && (
            <p
              id="checkout-date-error"
              role="alert"
              className="font-body text-body-sm text-error"
            >
              {errors.checkOutDate}
            </p>
          )}
        </div>

        {/* Room Preference */}
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="room-preference"
            className="font-label text-label-md text-on-surface"
          >
            Room Preference <span className="text-error">*</span>
          </label>
          <select
            id="room-preference"
            name="roomPreference"
            value={roomPreference}
            onChange={(e) =>
              setRoomPreference(e.target.value as RoomPreference)
            }
            aria-invalid={Boolean(errors.roomPreference)}
            className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            <option value="Regular Room">Regular Room (₹1,500/day)</option>
            <option value="Deluxe Room">Deluxe Room (₹2,000/day)</option>
          </select>
          {errors.roomPreference && (
            <p role="alert" className="font-body text-body-sm text-error">
              {errors.roomPreference}
            </p>
          )}
        </div>

        {/* Number of Guests */}
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="guest-count"
            className="font-label text-label-md text-on-surface"
          >
            Number of Guests <span className="text-error">*</span>
          </label>
          <input
            id="guest-count"
            name="guestCount"
            type="number"
            min={1}
            max={30}
            required
            value={guestCount}
            onChange={(e) => setGuestCount(e.target.value)}
            aria-invalid={Boolean(errors.guestCount)}
            aria-describedby={
              errors.guestCount ? "guest-count-error" : undefined
            }
            className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
          {errors.guestCount && (
            <p
              id="guest-count-error"
              role="alert"
              className="font-body text-body-sm text-error"
            >
              {errors.guestCount}
            </p>
          )}
        </div>

        {/* Additional Message */}
        <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
          <label
            htmlFor="guest-message"
            className="font-label text-label-md text-on-surface"
          >
            Additional Message
          </label>
          <textarea
            id="guest-message"
            name="additionalMessage"
            rows={3}
            maxLength={500}
            placeholder="Share arrival timing or any questions about your stay..."
            value={additionalMessage}
            onChange={(e) => setAdditionalMessage(e.target.value)}
            aria-invalid={Boolean(errors.additionalMessage)}
            className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
          {errors.additionalMessage && (
            <p role="alert" className="font-body text-body-sm text-error">
              {errors.additionalMessage}
            </p>
          )}
        </div>

        {/* Policy Consent Checkbox */}
        <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
          <div className="flex items-start gap-2.5">
            <input
              id="booking-consent"
              name="agreedToPolicies"
              type="checkbox"
              required
              checked={agreedToPolicies}
              onChange={(e) => {
                setAgreedToPolicies(e.target.checked);
                if (e.target.checked) {
                  setErrors((prev) => ({
                    ...prev,
                    agreedToPolicies: undefined,
                  }));
                }
              }}
              aria-invalid={Boolean(errors.agreedToPolicies)}
              aria-describedby={
                errors.agreedToPolicies ? "booking-consent-error" : undefined
              }
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-outline-variant text-primary accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            />
            <label
              htmlFor="booking-consent"
              className="font-body text-body-sm text-on-surface leading-snug cursor-pointer"
            >
              I have read and agree to the{" "}
              <Link
                href="/terms-and-conditions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
              >
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
              >
                Privacy Policy
              </Link>
              . <span className="text-error">*</span>
            </label>
          </div>
          {errors.agreedToPolicies && (
            <p
              id="booking-consent-error"
              role="alert"
              className="font-body text-body-sm text-error"
            >
              {errors.agreedToPolicies}
            </p>
          )}
        </div>

        {/* Submit Row */}
        <div className="sm:col-span-2 pt-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <span className="font-body text-body-sm text-on-surface-muted">
            Opens WhatsApp with your enquiry details pre-filled.
          </span>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded bg-primary border border-primary text-on-primary font-label text-label-lg shadow-sm transition-all duration-state-change ease-state-change hover:bg-secondary hover:border-secondary hover:-translate-y-0.5 w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <MessageCircle className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span>Send WhatsApp Enquiry</span>
          </button>
        </div>
      </form>

      {/* Enquiry Ready Confirmation Banner */}
      {whatsappUrl && (
        <div
          id="enquiry-result"
          role="status"
          className="mt-gutter-lg p-gutter-md rounded bg-primary-container border border-muted-sage text-on-primary-container flex flex-col gap-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <p className="font-body text-body-sm font-bold">
              Your WhatsApp enquiry is ready to send to{" "}
              {`Bhuwan Bhatt (+91 9012321223)`}.
            </p>
            <a
              id="whatsapp-launch"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md shrink-0 hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Open WhatsApp</span>
            </a>
          </div>
          <pre className="font-mono text-xs bg-surface-low/90 text-on-surface p-3 rounded border border-outline-variant whitespace-pre-wrap break-words">
            {previewMessage}
          </pre>
        </div>
      )}
    </div>
  );
}
