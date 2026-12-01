API: Lead Intake Webhook
Base URL: https://api.example.com/v1
Endpoint: POST /leads
What it does: Validates lead info and saves a new record.

Auth: Bearer Token -> Header: Authorization: Bearer <TOKEN>

Inputs:
- name (string, req): trim spaces
- email (string, req): lowercase, must have @ and domain
- budget (number, opt): convert string to number, fallback 0

Example Request:
POST https://api.example.com/v1/leads
Body: {"name":" Rafi ","email":"RAFI@Mail.com","budget":"500"}

Success (201):
{"id":"lead_101","email":"rafi@mail.com","budget":500}

Errors to watch:
- 400: bad JSON or missing name/email
- 401: missing/bad token
- 429: too many requests -> wait and retry

Gotchas / Edge cases:
- "500" comes as string -> coerce to number
- Same email inside 5 min -> returns existing lead_101