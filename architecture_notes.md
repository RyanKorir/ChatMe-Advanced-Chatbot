
# ChatMe Technical Architecture & Vision

## 1. Technical Stack Overview
- **Frontend**: React 18+ with TypeScript for type safety.
- **Styling**: Tailwind CSS for a minimalist, modern, and adaptive UI.
- **AI Core**: Google Gemini 3 Pro (Complex reasoning) and Flash (Extraction & Summary).
- **Grounding**: Built-in Google Search grounding to minimize hallucinations.
- **Storage**: LocalStorage for session persistence (simulation of a Vector Store/DB for this demo).

## 2. Memory System Architecture
### Temporary Memory (Session Cache)
- Stored in React State and persisted in LocalStorage.
- Contains the raw messages of the active conversation.
- Clearable by starting a "New Chat".

### Long-Term Memory (The "Core")
- **Extraction Layer**: After every major interaction, a "Flash" model analyzes the turn for significant user attributes.
- **Privacy Filtering**: Only abstract summaries (e.g., "User likes Python over Java") are stored, not sensitive raw logs.
- **Retrieval**: Stored memories are injected into the *System Instruction* of future turns, giving ChatMe "persistent awareness".

## 3. Ethics & Safety
- **Transparency**: Users can view exactly what ChatMe "knows" via the Memory Manager.
- **Agency**: Every single memory can be edited or deleted by the user.
- **Grounding**: Use of trusted search indices ensures answers are verifiable.

## 4. The 5-Year Vision
In 5 years, ChatMe evolves from a chat box to a **Personal Intelligence Layer**.
- **Proactive Growth**: It doesn't just respond; it suggests tasks based on your projects.
- **Personality Synthesis**: It evolves its humor and style to match the user's personality through deep alignment.
- **Multi-Modal Integration**: Seamlessly switch between voice, video, and text across devices.
- **Autonomous Assistant**: ChatMe will be able to perform actions (booking, researching, coding) autonomously within user-defined boundaries.

**ChatMe isn't just an assistant; it's a reflection of your digital journey, growing smarter with every word.**
