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
