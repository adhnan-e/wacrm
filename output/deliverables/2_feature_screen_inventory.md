# Feature & Screen Inventory

Based on the analysis of the Next.js application, here is the required screen inventory for the Flutter application:

## 1. Authentication Flow
- **Splash Screen**: App branding, check authentication status.
- **Login Screen**: Email/Password login.
- **Sign Up Screen**: Account registration.
- **Forgot Password Screen**: Password reset flow.
- **Join Account Screen**: Process account invitations.

## 2. Dashboard
- **Main Dashboard Screen**: High-level metrics (response times, volume, pipeline value).
- **Activity Feed**: Recent events across the CRM.

## 3. Inbox
- **Conversation List**: List of active/pending/closed conversations. Filters by assignee or status.
- **Chat Interface**:
  - Message history.
  - Composer (text, media, template sending).
  - Internal notes tab.
- **Contact Info Panel**: Sidebar/Drawer showing contact details, tags, and linked deals.

## 4. Contacts
- **Contact List**: Searchable, filterable list of all contacts.
- **Contact Details**: Profile, custom fields, tags, conversation history, notes, deals.
- **Add/Edit Contact Modal/Screen**: Form to create or update contact details.

## 5. Pipelines (Deals)
- **Pipeline List**: Overview of different sales pipelines.
- **Kanban Board**: Drag-and-drop board for deals within a pipeline.
- **Deal Details Modal/Screen**: Deal value, linked contact, notes, status.

## 6. Broadcasts
- **Broadcast List**: History of past and scheduled broadcasts with high-level stats.
- **Create Broadcast Flow**:
  - Step 1: Select Template.
  - Step 2: Define Audience (filters/tags).
  - Step 3: Map variables.
  - Step 4: Schedule/Send.
- **Broadcast Report**: Detailed metrics (delivered, read, replied).

## 7. Automations
- **Automation List**: Active and inactive flows.
- **Flow Builder**: Visual node-based builder (Triggers and Actions). *Note: Building a complex node editor in Flutter can be challenging; might require a specialized package like `flutter_flow_chart` or custom canvas drawing.*
- **Execution Logs**: History of automation runs.

## 8. Settings
- **Profile Settings**: Name, avatar, password.
- **Account & Team**: Manage members, roles, send invites.
- **WhatsApp Configuration**: Connect/disconnect WABA, webhook status.
- **Templates Management**: View Meta-approved templates, create new templates (submit to Meta).
- **Tags & Custom Fields Management**: Define available tags and custom fields.
