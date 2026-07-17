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
