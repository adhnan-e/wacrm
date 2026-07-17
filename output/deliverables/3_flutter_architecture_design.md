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
