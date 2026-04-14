# Fastify Demo with SQLite

This is a simple demo API built with Fastify and TypeScript using SQLite as the database.

## Prerequisites

- Node.js (LTS recommended)
- npm

## Installation

```bash
npm install
```

## Development

Start the API in development mode using `ts-node`:

```bash
npm start
```

By default the server is started from `src/app.ts`. Check that file for the configured port and routes.

## API Endpoints

Base URL: `http://localhost:3000`

### GET /tickets

Returns the list of tickets ordered by creation date (newest first).

- Optional query parameter:
	- `priority`: filter by priority (for example: `LOW`, `MEDIUM`, `HIGH`).

**Examples:**

- Get all tickets:

	```bash
	curl http://localhost:3000/tickets
	```

- Get only HIGH priority tickets:

	```bash
	curl "http://localhost:3000/tickets?priority=HIGH"
	```

### POST /tickets

Creates a new ticket.

- Request body (JSON):

	```json
	{
		"title": "Example ticket",
		"description": "Something is not working",
		"priority": "HIGH" // optional, defaults to MEDIUM
	}
	```

- Successful response (201 Created):

	```json
	{
		"id": 1,
		"title": "Example ticket",
		"status": "OPEN"
	}
	```

**Example request:**

```bash
curl -X POST http://localhost:3000/tickets \
	-H "Content-Type: application/json" \
	-d '{
		"title": "Example ticket",
		"description": "Something is not working",
		"priority": "HIGH"
	}'
```

### PATCH /tickets/:id

Updates the status of an existing ticket.

- URL parameter:
	- `id`: ticket identifier (number).

- Request body (JSON):

	```json
	{
		"status": "CLOSED" // or another valid status
	}
	```

**Example request:**

```bash
curl -X PATCH http://localhost:3000/tickets/1 \
	-H "Content-Type: application/json" \
	-d '{
		"status": "CLOSED"
	}'
```

## Project Structure

- `src/app.ts` – Fastify application entry point
- `src/plugins/database.ts` – Database (SQLite) plugin configuration
- `src/routes/tickets.ts` – Example tickets routes
- `src/types/Ticket.ts` – Ticket TypeScript type definition

## License

ISC
