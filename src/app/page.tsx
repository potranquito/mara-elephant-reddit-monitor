import { RedditService } from '@/lib/reddit-service';

export default async function Home() {
  const service = new RedditService();
  const posts = await service.searchPosts();

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mara Elephant Reddit Monitor</h1>
          <p className="text-gray-600 mt-2">
            Discovering and engaging with conservation discussions.
          </p>
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
            <p className="text-sm text-yellow-800">
              <strong>Status:</strong> Pending Reddit Data API Approval. Currently running in <strong>Mock Mode</strong>.
            </p>
          </div>
        </header>

        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Latest Relevant Posts</h2>
          <div className="space-y-4">
            {posts.length === 0 ? (
              <p className="text-gray-500">No relevant posts found at this time.</p>
            ) : (
              posts.map((post) => (
                <div key={post.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                      r/{post.subreddit}
                    </span>
                    <span className="text-gray-400 text-xs">
                      {new Date(post.created_utc * 1000).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    <a
                      href={`https://reddit.com${post.permalink}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-blue-600 hover:underline"
                    >
                      {post.title}
                    </a>
                  </h3>
                  <div className="mt-4">
                    <a
                      href={`https://reddit.com${post.permalink}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-blue-600 hover:text-blue-800"
                    >
                      View on Reddit &rarr;
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
