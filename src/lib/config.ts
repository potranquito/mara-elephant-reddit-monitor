import dotenv from 'dotenv';

dotenv.config();

export const config = {
    reddit: {
        clientId: process.env.REDDIT_CLIENT_ID || '',
        clientSecret: process.env.REDDIT_SECRET || '',
        userAgent: process.env.REDDIT_USER_AGENT || 'MaraElephantMonitor/1.0.0',
    },
    keywords: [
        'elephant poaching',
        'Mara elephants',
        'human-elephant conflict',
        'elephant conservation Kenya'
    ],
    subreddits: [
        'Conservation',
        'Wildlife',
        'Nature',
        'environment'
    ]
};
