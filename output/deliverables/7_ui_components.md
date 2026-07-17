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
