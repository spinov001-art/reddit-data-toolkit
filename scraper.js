const https = require('https');

const args = process.argv.slice(2);
let subreddit = 'programming', sort = 'hot', limit = 25;

for (let i = 0; i < args.length; i += 2) {
    if (args[i] === '--subreddit') subreddit = args[i+1];
    if (args[i] === '--sort') sort = args[i+1];
    if (args[i] === '--limit') limit = parseInt(args[i+1]);
}

const url = `https://www.reddit.com/r/${subreddit}/${sort}.json?limit=${limit}`;

https.get(url, { headers: { 'User-Agent': 'RedditDataToolkit/1.0' } }, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        const posts = JSON.parse(data).data.children.map(c => ({
            title: c.data.title,
            score: c.data.score,
            author: c.data.author,
            num_comments: c.data.num_comments,
            url: `https://reddit.com${c.data.permalink}`,
            created: new Date(c.data.created_utc * 1000).toISOString(),
            selftext: c.data.selftext?.substring(0, 200) || '',
            subreddit: c.data.subreddit,
            upvote_ratio: c.data.upvote_ratio
        }));
        console.log(JSON.stringify(posts, null, 2));
        process.stderr.write(`\nExtracted ${posts.length} posts from r/${subreddit}\n`);
    });
}).on('error', e => console.error('Error:', e.message));
