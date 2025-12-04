# Mara Elephant Reddit Monitor

A specialized, read-only dashboard tool designed to help the **Mara Elephant Project (MEP)** discover and manually engage with relevant conservation discussions on Reddit.

> **Note**: This project is pending Reddit Data API approval. Until credentials are issued, all Reddit integration code uses mocked data or is disabled. Once access is granted, we will enable the read-only search functionality as described in our API access request.

## Mission
The Mara Elephant Project (MEP) is a nonprofit organization focused on African elephant conservation in the Maasai Mara. This tool aims to:
- **Surface relevant conversations**: Find posts about elephant poaching, human-elephant conflict, and conservation efforts.
- **Enable expert participation**: Allow MEP staff to manually join discussions to provide accurate, expert-backed information.
- **Combat misinformation**: Help correct misconceptions about conservation strategies and threats to wildlife.

## How It Works
1. **Read-Only Search**: The application uses the Reddit Data API to periodically search for specific keywords (e.g., "elephant poaching", "Mara conservation") in a curated list of subreddits (e.g., r/Conservation, r/Wildlife).
2. **Dashboard View**: Matches are displayed in an internal web dashboard for MEP staff to review.
3. **Manual Engagement**: Staff click through to the original Reddit thread and participate manually from their personal accounts. **This tool does not post, comment, or message automatically.**

## Architecture
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API Usage**: Reddit Data API (Read-Only)
- **Data Handling**: Minimal metadata storage (Post ID, Title, Link). Data is automatically purged after 30 days.

## Setup
1. Clone the repository.
2. Install dependencies: `npm install`
3. Configure environment variables in `.env`:
   ```bash
   REDDIT_CLIENT_ID=your_client_id
   REDDIT_SECRET=your_client_secret
   REDDIT_USER_AGENT=your_user_agent
   ```
4. Run the development server: `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000) with your browser.

## License
[MIT](LICENSE)
