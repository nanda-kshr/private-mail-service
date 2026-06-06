# Private Mail Service

A simple Next.js API service for sending emails using Gmail SMTP and a Google App Password.

I built this because my app is hosted on DigitalOcean, which blocks SMTP ports. This service runs separately (e.g. on Vercel) and acts as a mail relay — my main app calls this API to send emails without needing direct SMTP access.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

3. Run the dev server:

```bash
npm run dev
```

## API

### POST /api/send-mail

Send an email.

**Request body:**

| Field     | Type   | Required | Description             |
| --------- | ------ | -------- | ----------------------- |
| `to`      | string | Yes      | Recipient email address |
| `subject` | string | Yes      | Email subject line      |
| `text`    | string | *        | Plain text body         |
| `html`    | string | *        | HTML body               |

\* At least one of `text` or `html` is required.

**Example:**

```bash
curl -X POST http://localhost:3000/api/send-mail \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "subject": "Hello",
    "text": "This is a test email."
  }'
```

**Success response:**

```json
{ "messageId": "<unique-id@gmail.com>" }
```

**Error response:**

```json
{ "error": "Failed to send email", "details": "..." }
```

## Environment Variables

| Variable             | Description                          |
| -------------------- | ------------------------------------ |
| `SMTP_HOST`          | SMTP server host (e.g. smtp.gmail.com) |
| `SMTP_PORT`          | SMTP port (e.g. 587)                |
| `SMTP_USER`          | Your Gmail address                   |
| `GOOGLE_APP_PASSWORD`| Google App Password for your account |

To generate a Google App Password, go to [Google Account > App Passwords](https://myaccount.google.com/apppasswords).
# private-mail-service
