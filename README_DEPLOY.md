# Deployment Instructions

## 1. Environment Variables

You need to create a `.env.local` file in the root of the project with your Firebase configuration. You can copy the structure from `.env.local.example`.

```bash
cp .env.local.example .env.local
```

Fill in the values from your Firebase Console (Project Settings -> General -> Your apps).

## 2. Firebase Setup

### Auth
1. Go to Firebase Console -> Authentication.
2. Enable **Email/Password** sign-in provider.
3. Create your first admin user manually in the Firebase Console so you can log in.

### Firestore
1. Go to Firebase Console -> Firestore Database.
2. Create a database.
3. Set up the following collections (these will be created automatically when you add data, but you can set security rules):
   - `pricing`
   - `gallery`
   - `orders`
   - `leads`

### Storage
1. Go to Firebase Console -> Storage.
2. Enable Storage.
3. Configure CORS if you encounter issues uploading images from the browser.

## 3. Deployment to Firebase Hosting

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in the project root:
   ```bash
   firebase init
   ```
   - Select **Hosting**.
   - Select **Use an existing project**.
   - Select your project.
   - What do you want to use as your public directory? **out** (for static export) or **.next** (if using experimental web frameworks support). 
     *Recommendation:* Since we are using Next.js 13+, use Firebase's web frameworks support which handles the build. It will likely ask "Detected a Next.js codebase. This is an experimental integration". Say **Yes**.
   - If not using the experimental support, you can build the project `npm run build` and deploy.

4. Deploy:
   ```bash
   firebase deploy
   ```

## 4. Run Locally

```bash
npm run dev
```
