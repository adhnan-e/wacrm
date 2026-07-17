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
