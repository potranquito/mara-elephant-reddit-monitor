import { config } from './config';

export interface RedditPost {
    id: string;
    title: string;
    permalink: string;
    subreddit: string;
    created_utc: number;
}

export class RedditService {
    private isAuthenticated: boolean = false;

    constructor() {
        this.checkCredentials();
    }

    private checkCredentials() {
        if (config.reddit.clientId && config.reddit.clientSecret) {
            console.log('Reddit credentials found. Ready to authenticate.');
            this.isAuthenticated = true;
        } else {
            console.warn('No Reddit credentials found. Running in MOCK mode.');
            this.isAuthenticated = false;
        }
    }

    public async searchPosts(): Promise<RedditPost[]> {
        if (!this.isAuthenticated) {
            return this.getMockPosts();
        }

        // TODO: Implement actual Reddit API call here once approved.
        // This will use the /subreddits/search endpoint.
        console.log('Fetching posts from Reddit API...');
        return [];
    }

    private getMockPosts(): RedditPost[] {
        console.log('Returning mock data for demonstration...');
        return [
            {
                id: 'mock_1',
                title: 'Discussion: Elephant conservation strategies in Kenya',
                permalink: '/r/Conservation/comments/mock_1/discussion',
                subreddit: 'Conservation',
                created_utc: Date.now() / 1000
            },
            {
                id: 'mock_2',
                title: 'How can we help the Mara elephants?',
                permalink: '/r/Wildlife/comments/mock_2/help_mara',
                subreddit: 'Wildlife',
                created_utc: Date.now() / 1000
            },
            {
                id: 'mock_3',
                title: 'Recent sightings in the Mara Triangle',
                permalink: '/r/Nature/comments/mock_3/sightings',
                subreddit: 'Nature',
                created_utc: Date.now() / 1000
            }
        ];
    }
}
