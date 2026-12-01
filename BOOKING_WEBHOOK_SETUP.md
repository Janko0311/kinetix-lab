# BOOKING_WEBHOOK_SETUP.md

## Goal
Connect the booking modal form to Google Apps Script without triggering CORS preflight issues.

## Frontend Rule
The request must use:

- method: `POST`
- header: `Content-Type: text/plain;charset=utf-8`
- body: `JSON.stringify(payload)`

Do not use `application/json`.

## Expected Payload
```json
{
  "name": "Janko",
  "email": "example@email.com",
  "topic": "Full-Stack MVP",
  "message": "I want to build ...",
  "source": "kinetix-lab-booking-modal",
  "submittedAt": "2026-12-01T12:00:00.000Z"
}
