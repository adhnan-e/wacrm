# Product Analysis Report: wacrm

## Product Overview
wacrm is a self-hosted Customer Relationship Management (CRM) template specifically designed for WhatsApp. It integrates with the official WhatsApp Business API to provide a shared inbox, contact management, sales pipelines, broadcast messaging, and no-code automations. It is currently built as a modern web application using Next.js 16 (App Router), Supabase (PostgreSQL, Auth, Storage, RLS), and Tailwind CSS.

## Core Features and Functionality

### 1. Shared Inbox
- **Purpose**: Manage inbound and outbound WhatsApp messages collaboratively.
- **Features**:
  - Multi-agent access to a single WhatsApp number.
  - Per-conversation assignment.
  - Conversation status tracking (open, pending, closed).
  - Rich media support (text, image, document, audio, video, location, templates, interactive messages).
  - Message status tracking (sending, sent, delivered, read, failed).
  - Internal notes on contacts.
  - Message reactions.

### 2. Contact Management
- **Purpose**: Centralized database of customers/leads.
- **Features**:
  - Core fields (Phone, Name, Email, Company).
  - Custom fields (dynamic key-value pairs).
  - Tagging system for segmentation.
  - Contact deduplication.
  - Notes history.

### 3. Sales Pipelines (CRM)
- **Purpose**: Visual tracking of deals and sales progress.
- **Features**:
  - Kanban board visualization.
  - Customizable stages per pipeline.
  - Deal cards linked to contacts and conversations.
  - Value and currency tracking per deal.
  - Status tracking (open, won, lost).

### 4. Broadcasts
- **Purpose**: Bulk messaging to segmented audiences.
- **Features**:
  - Use of Meta-approved message templates.
  - Delivery and read receipt tracking.
  - Per-recipient variable substitution (personalization).
  - Audience filtering based on tags/custom fields.
  - Status tracking per recipient (pending, sent, delivered, read, replied, failed).

### 5. Automations (Flows)
- **Purpose**: No-code visual builder for automated workflows.
- **Features**:
  - Triggers: New message, first inbound, keyword match, new contact, conversation assigned, tag added, time-based.
  - Actions/Steps: Send message/template, add/remove tag, assign conversation, update custom field, create deal, wait, conditional branch, webhook, close conversation.
  - Execution logging and audit trails.

### 6. Dashboard & Reporting
- **Purpose**: High-level overview of account activity.
- **Features**:
  - Response times.
  - Daily message volume.
  - Pipeline value summary.
  - Cross-module activity feed.

### 7. Account Management
- **Purpose**: Multi-tenant and role-based access control.
- **Features**:
  - Multi-user accounts (owner, admin, agent, viewer roles).
  - Invitation system.
  - Role-gated UI and API.
  - Supabase Auth integration.

## UI/UX Patterns
- **Layout**: Standard web dashboard with sidebar navigation and main content area.
- **Components**: Utilizes standard UI components (tables, forms, modals, Kanban boards, flow builders).
- **Styling**: Tailwind CSS, utilizing a clean, modern aesthetic with responsive design principles.

## External Integrations
- **Supabase**: Primary backend for Postgres database, authentication, row-level security (RLS), and storage.
- **WhatsApp Business API (Meta Cloud API)**: Primary communication channel for sending/receiving messages and managing templates.
