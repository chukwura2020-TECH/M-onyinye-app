import { Resend } from "resend";
import type { Reservation } from "@/types";
import { SERVICE_LABELS, formatDate, formatTime } from "@/lib/utils";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL ?? "noreply@mamaonyinye.com";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@mamaonyinye.com";

export async function sendReservationConfirmation(reservation: Reservation) {
    const serviceLabel = SERVICE_LABELS[reservation.service] ?? reservation.service;
    const dateStr = formatDate(reservation.date);
    const timeStr = formatTime(reservation.time);

    await resend.emails.send({
        from: FROM,
        to: reservation.email,
        subject: `Reservation Confirmed – Mama Onyinye LandMark`,
        html: `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"><title>Reservation Confirmation</title></head>
      <body style="font-family: Georgia, serif; background: #0A0A0A; color: #F5F0E8; margin: 0; padding: 0;">
        <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
          <div style="text-align: center; margin-bottom: 40px;">
            <h1 style="color: #C9A84C; font-size: 28px; margin: 0;">Mama Onyinye LandMark</h1>
            <p style="color: #9A7D2E; margin: 8px 0 0;">A Culinary Experience Like No Other</p>
          </div>
          <div style="border: 1px solid #2A2A2A; border-radius: 8px; padding: 32px; background: #1A1A1A;">
            <h2 style="color: #E2C97E; margin-top: 0;">Reservation Confirmed ✓</h2>
            <p>Dear ${reservation.name},</p>
            <p>We are delighted to confirm your reservation at Mama Onyinye LandMark. Here are your booking details:</p>
            <table style="width: 100%; border-collapse: collapse; margin: 24px 0;">
              <tr style="border-bottom: 1px solid #2A2A2A;">
                <td style="padding: 12px 0; color: #C9A84C; font-weight: bold;">Service</td>
                <td style="padding: 12px 0;">${serviceLabel}</td>
              </tr>
              <tr style="border-bottom: 1px solid #2A2A2A;">
                <td style="padding: 12px 0; color: #C9A84C; font-weight: bold;">Date</td>
                <td style="padding: 12px 0;">${dateStr}</td>
              </tr>
              <tr style="border-bottom: 1px solid #2A2A2A;">
                <td style="padding: 12px 0; color: #C9A84C; font-weight: bold;">Time</td>
                <td style="padding: 12px 0;">${timeStr}</td>
              </tr>
              <tr style="border-bottom: 1px solid #2A2A2A;">
                <td style="padding: 12px 0; color: #C9A84C; font-weight: bold;">Guests</td>
                <td style="padding: 12px 0;">${reservation.guests} ${reservation.guests === 1 ? "person" : "people"}</td>
              </tr>
              ${reservation.special_requests ? `
              <tr>
                <td style="padding: 12px 0; color: #C9A84C; font-weight: bold;">Special Requests</td>
                <td style="padding: 12px 0;">${reservation.special_requests}</td>
              </tr>` : ""}
            </table>
            <p style="color: #9A7D2E; font-size: 14px;">📍 V94W+P6Q, University Rd, Government Station, Nsukka 410111, Enugu, Nigeria</p>
            <p style="color: #9A7D2E; font-size: 14px;">🕐 Hours: 9AM – 9PM daily</p>
          </div>
          <p style="text-align: center; color: #555; font-size: 12px; margin-top: 32px;">
            © 2025 Mama Onyinye LandMark. All rights reserved.
          </p>
        </div>
      </body>
      </html>
    `,
    });
}

export async function sendAdminNotification(reservation: Reservation) {
    const serviceLabel = SERVICE_LABELS[reservation.service] ?? reservation.service;
    const dateStr = formatDate(reservation.date);
    const timeStr = formatTime(reservation.time);

    await resend.emails.send({
        from: FROM,
        to: ADMIN_EMAIL,
        subject: `New Reservation – ${reservation.name} (${serviceLabel})`,
        html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2>New Reservation Received</h2>
        <table style="width:100%; border-collapse: collapse;">
          <tr><td style="padding:8px; font-weight:bold;">Name</td><td style="padding:8px;">${reservation.name}</td></tr>
          <tr><td style="padding:8px; font-weight:bold;">Email</td><td style="padding:8px;">${reservation.email}</td></tr>
          <tr><td style="padding:8px; font-weight:bold;">Phone</td><td style="padding:8px;">${reservation.phone}</td></tr>
          <tr><td style="padding:8px; font-weight:bold;">Service</td><td style="padding:8px;">${serviceLabel}</td></tr>
          <tr><td style="padding:8px; font-weight:bold;">Date</td><td style="padding:8px;">${dateStr}</td></tr>
          <tr><td style="padding:8px; font-weight:bold;">Time</td><td style="padding:8px;">${timeStr}</td></tr>
          <tr><td style="padding:8px; font-weight:bold;">Guests</td><td style="padding:8px;">${reservation.guests}</td></tr>
          ${reservation.special_requests ? `<tr><td style="padding:8px; font-weight:bold;">Notes</td><td style="padding:8px;">${reservation.special_requests}</td></tr>` : ""}
        </table>
        <p><a href="${process.env.NEXT_PUBLIC_SITE_URL}/admin/reservations">View in Admin Dashboard →</a></p>
      </div>
    `,
    });
}
