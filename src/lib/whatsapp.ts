import {
  compareIsoDates,
  formatIsoToIndian,
  getTodayIsoDate,
  normalizeToIsoDate,
} from "./date-utils";
import { SITE_CONFIG } from "./site-data";

export type RoomPreference = "Regular Room" | "Deluxe Room";

export interface BookingEnquiryInput {
  guestName: string;
  phoneNumber: string;
  checkInDate: string;
  checkOutDate: string;
  roomPreference: RoomPreference;
  guestCount: string;
  additionalMessage: string;
  agreedToPolicies?: boolean;
  honeypot?: string;
}

export interface ValidationErrors {
  guestName?: string;
  phoneNumber?: string;
  checkInDate?: string;
  checkOutDate?: string;
  roomPreference?: string;
  guestCount?: string;
  additionalMessage?: string;
  agreedToPolicies?: string;
  form?: string;
}

const VALID_ROOMS: readonly RoomPreference[] = ["Regular Room", "Deluxe Room"];

/**
 * Parses room preference from either URL search (?room=...) or hash (#booking?room=...).
 */
export function parseRoomPreferenceFromUrl(
  search: string,
  hash: string,
): RoomPreference | null {
  const fromSearch = new URLSearchParams(search).get("room");
  if (fromSearch && VALID_ROOMS.includes(fromSearch as RoomPreference)) {
    return fromSearch as RoomPreference;
  }

  const hashQueryIdx = hash.indexOf("?");
  if (hashQueryIdx !== -1) {
    const hashQuery = hash.slice(hashQueryIdx + 1).split("#")[0];
    const fromHash = new URLSearchParams(hashQuery).get("room");
    if (fromHash && VALID_ROOMS.includes(fromHash as RoomPreference)) {
      return fromHash as RoomPreference;
    }
  }

  return null;
}

/**
 * Strips control characters and caps length to protect outgoing URL payloads.
 */
export function sanitizeText(value: string, maxLength = 300): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

export function validateBookingEnquiry(
  input: BookingEnquiryInput,
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (input.honeypot && input.honeypot.trim().length > 0) {
    errors.form = "Submission rejected. Please contact us directly via phone or WhatsApp.";
    return errors;
  }

  const name = sanitizeText(input.guestName, 100);
  if (!name || name.length < 2) {
    errors.guestName = "Please enter your full name (at least 2 characters).";
  }

  const normalizedPhone = normalizePhoneDigits(input.phoneNumber);
  const digitsOnly = normalizedPhone.replace(/\D/g, "");
  if (!normalizedPhone || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phoneNumber =
      "Please enter a valid 10 to 15 digit phone number (e.g., +91 9012321223).";
  }

  const normalizedCheckIn = input.checkInDate
    ? normalizeToIsoDate(input.checkInDate)
    : null;
  const normalizedCheckOut = input.checkOutDate
    ? normalizeToIsoDate(input.checkOutDate)
    : null;
  const todayIso = getTodayIsoDate();

  if (!input.checkInDate) {
    errors.checkInDate = "Please select a check-in date.";
  } else if (!normalizedCheckIn) {
    errors.checkInDate = "Please provide a valid check-in date.";
  } else if (compareIsoDates(normalizedCheckIn, todayIso) < 0) {
    errors.checkInDate = "Check-in date cannot be in the past.";
  }

  if (!input.checkOutDate) {
    errors.checkOutDate = "Please select a check-out date.";
  } else if (!normalizedCheckOut) {
    errors.checkOutDate = "Please provide a valid check-out date.";
  } else if (
    normalizedCheckIn &&
    compareIsoDates(normalizedCheckOut, normalizedCheckIn) <= 0
  ) {
    errors.checkOutDate = "Check-out date must be later than check-in date.";
  }

  if (!VALID_ROOMS.includes(input.roomPreference)) {
    errors.roomPreference = "Please select either Regular Room or Deluxe Room.";
  }

  const guestsNumber = Number.parseInt(input.guestCount, 10);
  if (
    !input.guestCount ||
    Number.isNaN(guestsNumber) ||
    guestsNumber < 1 ||
    guestsNumber > 30
  ) {
    errors.guestCount = "Please enter a valid number of guests (1–30).";
  }

  if (input.additionalMessage && input.additionalMessage.length > 500) {
    errors.additionalMessage =
      "Additional message must be 500 characters or fewer.";
  }

  if (input.agreedToPolicies === false) {
    errors.agreedToPolicies =
      "Please agree to the Terms & Conditions and Privacy Policy.";
  }

  return errors;
}

export function buildWhatsAppEnquiryMessage(
  input: BookingEnquiryInput,
): string {
  const name = sanitizeText(input.guestName, 100);
  const phone = sanitizeText(input.phoneNumber, 25);
  const checkIn = formatIsoToIndian(sanitizeText(input.checkInDate, 20));
  const checkOut = formatIsoToIndian(sanitizeText(input.checkOutDate, 20));
  const room = VALID_ROOMS.includes(input.roomPreference)
    ? input.roomPreference
    : "Regular Room";
  const guests = String(Math.max(1, Number.parseInt(input.guestCount, 10) || 1));
  const message = sanitizeText(input.additionalMessage, 500) || "None";

  return [
    "Hello Nature and Culture Homestay,",
    "I would like to enquire about a booking.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Check-in: ${checkIn}`,
    `Check-out: ${checkOut}`,
    `Room Preference: ${room}`,
    `Guests: ${guests}`,
    `Additional Message: ${message}`,
    "Please share availability and booking details.",
  ].join("\n");
}

export function buildWhatsAppEnquiryUrl(input: BookingEnquiryInput): string {
  const message = buildWhatsAppEnquiryMessage(input);
  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildDefaultWhatsAppUrl(): string {
  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappDefaultMessage,
  )}`;
}
