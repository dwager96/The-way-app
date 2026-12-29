# The Way (beta)

A spiritual-habit app: pick something on your mind, read what Jesus said about it, and try it as one small daily practice.
This is the invited beta. Testers sign in with email and password, and their progress is saved to their account.

## How it's put together

| File | What it is |
| --- | --- |
| `index.html` | The app. **Built file — don't edit by hand**; run the build instead. |
| `src/base.js` | Core screens, teachings, habits and wording. Edit text here when baking in edits. |
| `src/beta.jsx` | Sign-in, cloud save, feedback, Terms/Privacy, admin Edit mode. |
| `src/legal.js` | Terms of Use and Privacy Policy text shown in the app. |
| `src/head.html` | Page head and styles. |
| `src/known-base.json` | Wording that Edit mode recognizes in `base.js`. |
| `passages.js` | Berean Standard Bible passages (public domain). |
| `firebase-config.js` | Firebase web config. Safe to publish: access is controlled by the security rules. |
| `user-cloud.js` | Sign-in and saving library (built from `cloud/user-cloud.src.js`). |
| `cloud/firestore.rules` | Database security rules (deployed with the command below, or pasted into the Firebase console). |
| `sw.js` | Service worker: shows reminder notifications and opens the app when one is tapped. |
| `functions/` | Scheduled sender: every 5 minutes, sends due reminders through Firebase Cloud Messaging. |

## Building

```
npm i @babel/core @babel/preset-react
node tools/build.js                      # rebuilds index.html

npm i firebase@13.3.0 esbuild            # only if cloud/user-cloud.src.js changes
npx esbuild cloud/user-cloud.src.js --bundle --format=iife --minify --target=es2020 --legal-comments=eof --outfile=user-cloud.js
```

## Deploying the reminder sender

Needs the Firebase Blaze plan. From Google Cloud Shell (console.cloud.google.com, the `>_` icon), signed in as the project owner:

```
git clone https://github.com/dwager96/The-way-app && cd The-way-app
npx -y firebase-tools@latest login --no-localhost
npx -y firebase-tools@latest deploy --only functions,firestore:rules --project theway-cb4be --force
```

Re-run the last two lines (after `git pull`) only when `functions/` or the rules change.

## Editing wording

1. Sign in with an admin account (listed in Firestore `admins/{uid}`).
2. Tap **Edit mode** in the top bar, then **Edit text**, and tap any outlined text.
3. Edits show for every tester right away. To make them permanent, open the edits list, tap **Copy my edits**, and ask Claude to bake them into `src/base.js`; then remove the live edits.

## Data

- `users/{uid}`: one tester's progress (only that account can read it).
- `content/{id}`: live wording edits (readable by all, writable by admins).
- `feedback/{id}`: tester feedback, stored without account details (readable by admins).
- `push/{uid}`: a tester's time zone and the devices that turned on reminder notifications.
- Google Analytics records screen views only, with Google signals and ad personalization off.
