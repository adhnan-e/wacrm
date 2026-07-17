# Setup and Deployment Instructions (Flutter)

1. **Install Flutter**: Ensure you have the Flutter SDK installed (stable channel).
2. **Clone the Repository**: `git clone <your-repo> && cd <repo>`
3. **Install Dependencies**: `flutter pub get`
4. **Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
5. **Run the App**:
   ```bash
   flutter run -d chrome # For web development
   flutter run -d ios    # For iOS simulator
   flutter run -d android # For Android emulator
   ```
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
# Flutter Architecture Design

## Architecture Pattern: Clean Architecture

To ensure the Flutter application is scalable, testable, and maintainable, we will use a **Clean Architecture** approach combined with **Feature-Driven Development**. This isolates the business logic from the UI and infrastructure details.

### Layers

1.  **Domain Layer (Core)**:
    *   **Entities**: Pure Dart objects representing the core business models (e.g., `Contact`, `Message`, `Deal`). No framework dependencies.
    *   **Repositories (Interfaces)**: Abstract definitions of data access methods.
    *   **Use Cases**: Application-specific business rules. Each use case represents a specific action (e.g., `SendMessageUseCase`, `GetContactsUseCase`).

2.  **Data Layer**:
    *   **Models**: Data Transfer Objects (DTOs) that map to JSON from Supabase. These extend or implement Domain Entities.
    *   **Repositories (Implementations)**: Concrete implementations of the interfaces defined in the Domain layer. These handle caching and coordinate between data sources.
    *   **Data Sources**:
        *   *Remote*: Supabase client (using `supabase_flutter`).
        *   *Local*: Caching mechanism (e.g., `hive` or `shared_preferences`).

3.  **Presentation Layer (UI)**:
    *   **State Management**: `provider` will be used for state management and dependency injection.
    *   **Controllers/ChangeNotifiers**: Manage the state of the UI based on data from the Use Cases and notify listeners of changes.
    *   **Widgets/Screens**: Flutter UI components that listen to state changes.

## State Management: Provider
We will use **Provider** (`provider`).
*   **Why**: It is the standard recommended approach by the Flutter team for state management and dependency injection. It's simple, well-understood, and integrates cleanly with the Flutter widget tree.
*   **Structure**:
    *   `Provider` for static dependencies (Repositories, Use Cases).
    *   `ChangeNotifierProvider` for mutable state (Screen controllers, Authentication state).
    *   `StreamProvider` for realtime Supabase subscriptions.

## Routing: GoRouter
We will use **go_router** for navigation.
*   **Why**: Supports deep linking, nested navigation (crucial for dashboard layouts with bottom/side navigation bars), and type-safe routing.

## Database & API Integration
*   **Supabase**: The primary backend. We will use `supabase_flutter`.
*   **Authentication**: Managed by Supabase Auth.
*   **Real-time Updates**: Crucial for a CRM (especially the Inbox). We will utilize Supabase Realtime subscriptions to listen for new messages, contact updates, etc.
# Project Folder Structure

```
lib/
├── core/
│   ├── config/             # Environment variables, themes
│   ├── constants/          # App-wide constants (colors, strings)
│   ├── error/              # Custom exceptions, failure classes
│   ├── network/            # Api clients (Supabase client setup)
│   ├── routing/            # GoRouter configuration
│   └── utils/              # Helper functions (date formatting, etc.)
├── features/
│   ├── auth/               # Authentication feature
│   │   ├── data/
│   │   ├── domain/
│   │   └── presentation/
│   ├── dashboard/
│   ├── inbox/              # Chat and conversations
│   ├── contacts/
│   ├── pipelines/          # Deals and Kanban
│   ├── broadcasts/
│   ├── automations/
│   └── settings/
├── shared/                 # Shared UI components
│   ├── widgets/            # Buttons, inputs, generic dialogs
│   └── layouts/            # Dashboard shell, responsive wrappers
└── main.dart
```

Each feature folder follows the Domain-Driven structure:
```
feature_name/
├── data/
│   ├── models/             # DTOs
│   ├── data_sources/       # Remote (Supabase) and Local
│   └── repositories/       # Implements domain repository interfaces
├── domain/
│   ├── entities/           # Pure Dart classes
│   ├── repositories/       # Interfaces
│   └── use_cases/          # Business logic executors
└── presentation/
    ├── controllers/        # ChangeNotifier classes for state
    ├── screens/            # UI Screens
    └── widgets/            # Feature-specific UI components
```
# Data Models and API Contracts

Based on the existing `src/types/index.ts`, here are the key Flutter data models.

*Note: In a full project, these would use packages like `freezed` or `json_serializable` for robust immutability and JSON mapping.*

```dart
// lib/features/auth/domain/entities/profile.dart
class Profile {
  final String id;
  final String userId;
  final String fullName;
  final String email;
  final String? avatarUrl;
  final String? accountId;
  final String? accountRole; // e.g., 'owner', 'admin', 'agent', 'viewer'
  final DateTime createdAt;

  Profile({required this.id, required this.userId, required this.fullName, required this.email, this.avatarUrl, this.accountId, this.accountRole, required this.createdAt});
}

// lib/features/contacts/domain/entities/contact.dart
class Contact {
  final String id;
  final String userId;
  final String phone;
  final String? name;
  final String? email;
  final String? company;
  final String? avatarUrl;
  final DateTime createdAt;
  final DateTime updatedAt;

  Contact({required this.id, required this.userId, required this.phone, this.name, this.email, this.company, this.avatarUrl, required this.createdAt, required this.updatedAt});
}

// lib/features/inbox/domain/entities/conversation.dart
enum ConversationStatus { open, pending, closed }

class Conversation {
  final String id;
  final String userId;
  final String contactId;
  final ConversationStatus status;
  final String? assignedAgentId;
  final String? lastMessageText;
  final DateTime? lastMessageAt;
  final int unreadCount;
  final DateTime createdAt;
  final DateTime updatedAt;
  final Contact? contact;

  Conversation({required this.id, required this.userId, required this.contactId, required this.status, this.assignedAgentId, this.lastMessageText, this.lastMessageAt, required this.unreadCount, required this.createdAt, required this.updatedAt, this.contact});
}

// lib/features/inbox/domain/entities/message.dart
enum SenderType { customer, agent, bot }
enum ContentType { text, image, document, audio, video, location, template, interactive }
enum MessageStatus { sending, sent, delivered, read, failed }

class Message {
  final String id;
  final String conversationId;
  final SenderType senderType;
  final String? senderId;
  final ContentType contentType;
  final String? contentText;
  final String? mediaUrl;
  final MessageStatus status;
  final DateTime createdAt;

  Message({required this.id, required this.conversationId, required this.senderType, this.senderId, required this.contentType, this.contentText, this.mediaUrl, required this.status, required this.createdAt});
}

// lib/features/pipelines/domain/entities/deal.dart
enum DealStatus { open, won, lost }

class Deal {
  final String id;
  final String pipelineId;
  final String stageId;
  final String? contactId;
  final String title;
  final double value;
  final DealStatus status;

  Deal({required this.id, required this.pipelineId, required this.stageId, this.contactId, required this.title, required this.value, required this.status});
}
```

## API Contracts (Supabase)
Flutter will directly interact with the Supabase PostgreSQL database using the `supabase_flutter` client.
- **Queries**: `supabase.from('table_name').select(...)`
- **Mutations**: `supabase.from('table_name').insert(...)`, `.update(...)`, `.delete(...)`
- **Realtime**: `supabase.from('table_name').stream(primaryKey: ['id'])`
# Navigation and State Management Strategy

## Navigation (`go_router`)
We will use a `ShellRoute` to wrap the dashboard sections with a common Sidebar/Bottom Navigation bar.

```dart
// Conceptual GoRouter setup
final router = GoRouter(
  initialLocation: '/splash',
  routes: [
    GoRoute(path: '/splash', builder: (context, state) => const SplashScreen()),
    GoRoute(path: '/login', builder: (context, state) => const LoginScreen()),
    ShellRoute(
      builder: (context, state, child) => DashboardShell(child: child),
      routes: [
        GoRoute(path: '/dashboard', builder: (context, state) => const DashboardScreen()),
        GoRoute(
          path: '/inbox',
          builder: (context, state) => const InboxScreen(),
          routes: [
             GoRoute(path: ':conversationId', builder: (context, state) => ChatScreen(id: state.pathParameters['conversationId']!))
          ]
        ),
        GoRoute(path: '/contacts', builder: (context, state) => const ContactsScreen()),
        GoRoute(path: '/pipelines', builder: (context, state) => const PipelinesScreen()),
        // ... other routes
      ],
    ),
  ],
  redirect: (context, state) {
     // Global auth check using Provider lookup
     // (Implementation depends on where the router is injected)
     return null;
  }
);
```

## State Management (`Provider`)

1.  **Global State (MultiProvider at App Root)**:
    *   `Provider<SupabaseClient>`: Injects the Supabase instance.
    *   `ChangeNotifierProvider<AuthController>`: Manages the current user session and profile globally.

2.  **Feature State (e.g., Inbox)**:
    *   `ChangeNotifierProvider<InboxController>`: Wraps the `InboxScreen` and holds the list of conversations and current filters.
    *   `StreamProvider<List<Message>>`: Wraps the `ChatScreen` to stream real-time messages for a specific conversation.

3.  **Local UI State**: Handled via `StatefulWidget` (e.g., form input states, toggle switches) unless it needs to be shared across widgets or involves complex business logic.
# UI Component Breakdown

The Flutter app will need a comprehensive design system mirroring the current Tailwind/shadcn setup.

## Shared Components (`lib/shared/widgets/`)
*   **Typography**: Defined in `ThemeData`.
*   **Buttons**: `PrimaryButton`, `SecondaryButton`, `OutlineButton`, `GhostButton`. Must support loading states and icons.
*   **Inputs**: `CustomTextField` (with validation), `SearchField`, `DropdownSelect`, `DateRangePicker`.
*   **Layout**: `ResponsiveShell` (Side nav on tablet/desktop, bottom nav on mobile).
*   **Data Display**: `DataTableWidget` (for Contacts, Broadcasts), `AvatarWidget`.
*   **Feedback**: `ToastService` (using packages like `toastification` or `bot_toast`), `LoadingOverlay`, `EmptyStateWidget`.

## Feature-Specific Components
*   **Inbox**: `ConversationListTile`, `ChatBubble` (handling different `ContentType` like images, templates, interactive buttons), `ComposerWidget` (with attachment picker).
*   **Pipelines**: `KanbanBoard`, `KanbanColumn`, `DealCard`. (Likely utilizing a package like `appflowy_board` or custom drag-and-drop).
*   **Automations**: `FlowCanvas`, `TriggerNode`, `ActionNode`.
# Implementation Roadmap

To build this product systematically in Flutter, we will follow these phases:

### Phase 1: Foundation (Current Focus)
1. Initialize Flutter project.
2. Setup Core Architecture (Provider, GoRouter, Supabase client).
3. Create generic UI components (Buttons, Inputs, Theme).
4. Implement Authentication Flow (Login, Auth State).

### Phase 2: Core CRM
1. Dashboard Shell & Navigation.
2. Contacts Module (List, View, Create, Edit).
3. Pipelines Module (Kanban board, Deals).

### Phase 3: Communication (The Inbox)
1. Conversation List with Real-time updates.
2. Chat Interface.
3. Message sending (text).
4. Message rendering (media, templates).

### Phase 4: Advanced Features
1. Broadcasts Module.
2. Automations (Flow Builder UI).
3. Settings (WhatsApp Config, Profile, Team).

### Phase 5: Polish & Deploy
1. Comprehensive Error Handling.
2. Responsive layout testing (Mobile vs Tablet vs Web).
3. Performance optimization.
# Complete Flutter Code (Conceptual Module)

*Note: As this is a massive application, providing the "Complete Flutter Code" for every module in a single text response is impossible and impractical. Instead, here is a representative example of how a core module (Authentication) is structured based on the Clean Architecture defined above using `provider`.*

## Example: Authentication Module Setup

### `lib/core/network/supabase_client.dart`
```dart
import 'package:supabase_flutter/supabase_flutter.dart';

final supabase = Supabase.instance.client;
```

### `lib/features/auth/domain/entities/profile.dart`
*(As defined in Section 5)*

### `lib/features/auth/domain/repositories/auth_repository.dart`
```dart
abstract class AuthRepository {
  Future<void> signIn(String email, String password);
  Future<void> signOut();
  Stream<bool> get authStateChanges;
}
```

### `lib/features/auth/data/repositories/auth_repository_impl.dart`
```dart
import 'package:supabase_flutter/supabase_flutter.dart';
import '../domain/repositories/auth_repository.dart';

class AuthRepositoryImpl implements AuthRepository {
  final SupabaseClient _client;

  AuthRepositoryImpl(this._client);

  @override
  Future<void> signIn(String email, String password) async {
    await _client.auth.signInWithPassword(email: email, password: password);
  }

  @override
  Future<void> signOut() async {
    await _client.auth.signOut();
  }

  @override
  Stream<bool> get authStateChanges =>
      _client.auth.onAuthStateChange.map((event) => event.session != null);
}
```

### `lib/features/auth/presentation/controllers/auth_controller.dart`
```dart
import 'package:flutter/material.dart';
import '../domain/repositories/auth_repository.dart';

class AuthController extends ChangeNotifier {
  final AuthRepository _authRepository;
  bool _isLoading = false;
  String? _errorMessage;

  AuthController(this._authRepository);

  bool get isLoading => _isLoading;
  String? get errorMessage => _errorMessage;

  Future<void> signIn(String email, String password) async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();

    try {
      await _authRepository.signIn(email, password);
    } catch (e) {
      _errorMessage = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }
}
```

### `lib/main.dart` (Dependency Injection)
```dart
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'core/network/supabase_client.dart';
import 'features/auth/data/repositories/auth_repository_impl.dart';
import 'features/auth/presentation/controllers/auth_controller.dart';
import 'features/auth/presentation/screens/login_screen.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        Provider<AuthRepository>(
          create: (_) => AuthRepositoryImpl(supabase),
        ),
        ChangeNotifierProxyProvider<AuthRepository, AuthController>(
          create: (context) => AuthController(context.read<AuthRepository>()),
          update: (context, authRepository, previous) => AuthController(authRepository),
        ),
      ],
      child: const MyApp(),
    ),
  );
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: const LoginScreen(),
    );
  }
}
```

### `lib/features/auth/presentation/screens/login_screen.dart`
```dart
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../controllers/auth_controller.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(16.0),
          child: Consumer<AuthController>(
            builder: (context, authController, child) {
              return Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  if (authController.errorMessage != null)
                    Text(authController.errorMessage!, style: const TextStyle(color: Colors.red)),
                  TextField(controller: _emailController, decoration: const InputDecoration(labelText: 'Email')),
                  TextField(controller: _passwordController, decoration: const InputDecoration(labelText: 'Password'), obscureText: true),
                  const SizedBox(height: 16),
                  authController.isLoading
                     ? const CircularProgressIndicator()
                     : ElevatedButton(
                         onPressed: () {
                           authController.signIn(
                             _emailController.text,
                             _passwordController.text,
                           );
                         },
                         child: const Text('Login'),
                       ),
                ],
              );
            },
          ),
        ),
      ),
    );
  }
}
```
