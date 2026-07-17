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
