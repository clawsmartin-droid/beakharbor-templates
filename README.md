# Beak Harbor Templates

Mirra automation templates for the Beak Harbor client network. Each template bundles scripts + configuration that can be deployed to client sub-accounts via the Beak Harbor admin panel.

## Templates

### lead-capture
HTTP endpoint that receives form submissions and stores them as leads.

### weekly-report
Scheduled script that generates weekly activity summaries.

### chat-responder
Auto-responds to incoming chat messages with customizable replies.

## Usage

These templates are deployed via:
- **Beak Harbor Admin** → `/admin/deploy` → Pick template → Select tenants → Deploy
- **API** → `POST beakharbor.com/api/deploy`

## Structure

Each template directory contains:
- `mirra.json` — Template manifest (name, description, runtime, config)
- `scripts/` — Script source files
