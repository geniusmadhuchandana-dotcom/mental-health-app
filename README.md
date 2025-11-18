# Mental Health Games (Minimal static site)

A small static website that provides short, supportive mental health activities and games. This is a lightweight demo containing:

- `index.html` — homepage listing activities
- `styles.css` — basic styles
- `app.js` — small JS scaffolding
Additional pages added:

- `games/journal.html` — local journaling page. Entries are stored in your browser (localStorage) and can be exported as JSON.
- `games/mood.html` — simple mood tracker (select a mood 1-5 and log it; history is stored locally).
- `games/gratitude.html` — daily gratitude journal with localStorage persistence.
- `games/relax.html` — progressive muscle relaxation guided exercise.
- `games/coloring.html` — mindful SVG coloring activity.
- `games/affirmations.html` — positive affirmations generator with save feature.
- `games/anger.html` — anger management techniques with guided practice and history tracking.

### AI Chat Assistant (Confidential & Advanced)

A privacy-first AI chat sidebar with advanced features is available on all pages:
- Click the 💬 button in the bottom-right corner
- All conversations are stored **locally only** in your browser
- Nothing is sent to external servers
- **Powered by TensorFlow.js Universal Sentence Encoder** running entirely in your browser
- Uses semantic similarity matching to understand context and provide empathetic responses
- Falls back to pattern matching if model fails to load
- Clear chat history anytime from the sidebar

**Advanced Features:**

1. **Real-time Sentiment Analysis**
   - Visualizes detected emotions as you type
   - Shows top 3 emotions with confidence scores
   - 12 emotion categories: anxiety, sadness, gratitude, sleep, overwhelm, loneliness, anger, fear, hope, guilt, confusion, neutral
   - **Export sentiment data** to JSON for personal tracking

2. **Conversation Memory**
   - Remembers previous messages for context-aware responses
   - Configurable memory (0-10 messages)
   - Shows "Context aware" badge on responses using memory

3. **Mood Tracker Integration**
   - AI adapts responses based on recent mood logs
   - Recognizes trends (improving/declining)
   - Provides personalized encouragement or support
   - Works seamlessly with the mood tracker page

4. **Voice Input** 🎤
   - Hands-free chatting using Web Speech API
   - Click microphone button to speak
   - Automatically transcribes to text
   - Works in Chrome, Edge, and Safari

5. **Guided Conversation Prompts** 💭
   - Click the thought bubble for conversation starters
   - Helpful when you're not sure what to say
   - Randomized prompts like "How are you feeling today?"

6. **Customizable Response Style**
   - **Warm**: Detailed, empathetic, supportive
   - **Balanced**: Clear and helpful (default)
   - **Concise**: Brief and to the point

7. **Settings Panel** (⚙️ button)
   - Adjust response style
   - Toggle sentiment visualization
   - Enable/disable activity suggestions
   - Control conversation memory
   - Toggle voice input and guided prompts
   - Enable mood tracker integration
   - Export sentiment data
   - Clear chat history

**Technical details:**
- Model: Universal Sentence Encoder (Lite) - ~50MB download
- Loads on-demand when first opened
- Runs inference locally using TensorFlow.js
- No API calls, no data leaves your device
- Semantic matching with cosine similarity
- Emotion-specific color coding in visualizations

Option B — Start a simple static server (recommended):

In PowerShell (from project root):

```powershell
cd "C:\Users\MADHU CHANDANA\OneDrive\Desktop\mental health app"
python -m http.server 8000 --bind 127.0.0.1
```

Then open http://127.0.0.1:8000 in your browser.

Notes & next steps
- This is a minimal prototype. Next items could include accessibility improvements, a mood tracker, journaling, and persistent state.
- If you'd like, I can add unit tests or convert this into a small React or Svelte app for easier extension.
Notes on privacy and persistence
- Both journaling and mood entries are stored only in the browser's Local Storage under keys `mh_journal_v1` and `mh_mood_v1`. They are not sent to any server by this demo.

Next steps you may want me to do:
- Improve accessibility (ARIA roles, better focus management) — I added some basic keyboard support already.
- Add authentication & remote sync (requires server/backend).
- Convert to a small SPA (React/Vite) if you want easier extension and routing.

Accessibility improvements added in this update
- Skip link to jump to main content for keyboard users.
- Focus outlines for interactive controls and tiles to improve keyboard visibility.
- Memory game tiles are keyboard-focusable and support Enter/Space to flip.
- Live region updates are added for important game status messages.

Persistence details
- The code exposes a small helper `MHStorage` in `app.js` (and `MHKeys`) that pages use for local persistence. If you prefer a server-sync option later, we can add an API backend and switch the storage implementation.

---

## New features added

### Mood sparkline
- `games/mood.html` now shows a small SVG sparkline of the last 30 mood entries for quick visual trends.

### Accessibility audit page
- `tools/a11y.html` — Load this page in the browser to run axe-core accessibility scans on your site. Useful for debugging a11y issues.

### React client (optional)
- `client/` — A minimal React + Vite app that mirrors the homepage. You can extend it with routing, state management, and more.

To run the client locally:

```powershell
cd client
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

To build the client for production:

```powershell
cd client
npm run build
```

The built files will be in `client/dist`.

### GitHub Actions deployment
- `.github/workflows/deploy.yml` — Automatically deploys the static site (or the built client if `client/package.json` exists) to GitHub Pages on every push to `main`.

To enable GitHub Pages:
1. Push this repo to GitHub.
2. Go to Settings → Pages → Source: GitHub Actions.
3. Push to `main` to trigger the workflow.

Safety
- This project is for supportive exercises only and is not a substitute for professional care. If someone is in immediate danger, contact local emergency services.
