# Product Brief

## Product definition

Zain's Serenity is a single-property hospitality website and property-operations application. It brings the public guest journey and the internal work of running a small hotel, guesthouse, resort or boutique stay into one Next.js application.

The repository is a fictional property showcase and MIT-licensed software template. It is not a live accommodation business, a multi-property marketplace or a multi-tenant SaaS product. The property identity, narrative, imagery, room inventory, rates, reviews, address and policies are sample content and must be verified before being used for a real property.

## Primary users

### Guest or traveller

Needs to discover rooms, understand dates and prices, request a stay, manage their booking, communicate with the property and retrieve reservation documents.

### Property administrator

Needs a protected workspace to manage bookings, rooms, guest enquiries, housekeeping, reviews, staff activity, recorded transactions and communication records.

### Property owner or decision-maker

Needs a view of operational activity and consent-based website trends without confusing pseudonymous traffic metrics with identified guests or manual ledger entries with payment settlement.

### Developer or technical reviewer

Needs a coherent full-stack example with server-side validation, access controls, a persistent data model, UI route coverage, documented operational boundaries and repeatable quality checks.

## Product model

One deployment represents one property configuration and one MongoDB database. Room inventory, pricing, timezone, policies, property content and administrative settings belong to that installation. Separate properties require separately configured deployments and data stores.

There is no tenant resolver, workspace switcher, subscription system or platform billing layer.

## Core workflows

1. A visitor explores the property and available rooms.
2. A guest selects dates, guest count and optional services.
3. The server validates stay dates and availability, calculates the price and creates a reservation record.
4. The guest manages the booking through their account, including status, cancellation request, invoice and conversation.
5. Staff review reservations, apply allowed status transitions and coordinate room readiness.
6. Checkout triggers a durable housekeeping follow-up and auditable operational records.
7. Staff record offline/external payment activity in the ledger; the application does not move funds.
8. Optional analytics summarizes public website activity after consent.

## Product principles

- **Guest clarity:** room, date, price and reservation status should be understandable before and after a booking request.
- **Operational accountability:** staff actions, housekeeping transitions, conversations, payment entries and email attempts have explicit records.
- **Server authority:** price, ownership, authorization and lifecycle changes are validated at the server boundary.
- **Privacy by design:** collect only the analytics properties required for aggregate insight; protect guest and staff records.
- **Honest state:** a manually entered payment is not processor settlement; a notification attempt is not proof of inbox delivery.
- **Maintainability:** keep business rules in shared server helpers and persistence in explicit domain models.
- **Adaptable content:** make sample property details replaceable without treating fictional claims as factual.

## Success criteria represented by the implementation

- A visitor can discover a room and submit a reservation request.
- A guest can retrieve their own booking, request cancellation, download a voucher/invoice and exchange booking-scoped messages.
- An administrator can manage bookings, inventory, housekeeping, enquiries, reviews and operational records.
- Staff can review message history, email attempts and administrative audit activity.
- The application can present consent-based traffic and operational report summaries.
- A developer can inspect route handlers, Mongoose models, tests, environment configuration and deployment guidance.

## Explicitly out of scope

- Multi-property tenant management, SaaS workspaces or subscription billing.
- OTA/channel-manager distribution or public marketplace discovery.
- Card processing, stored payment credentials, processor settlement, payouts or automatic refunds.
- Real-time chat infrastructure or a separate mobile push service.
- Cross-device visitor identity resolution or person-level surveillance.
- Any assertion that the sample property's history, location, ratings, awards, facilities or reviews are real.
