// Returns your YouTube channel's total view count. The API key stays on Netlify's server (never in the browser).
exports.handler = async () => {
  const key = process.env.YOUTUBE_API_KEY;
  const id = process.env.YOUTUBE_CHANNEL_ID;
  if (!key || !id) {
    return { statusCode: 500, body: JSON.stringify({ error: 'not configured' }) };
  }
  try {
    const url = 'https://www.googleapis.com/youtube/v3/channels?part=statistics&id=' + encodeURIComponent(id) + '&key=' + encodeURIComponent(key);
    const res = await fetch(url);
    const data = await res.json();
    const views = data.items && data.items[0] && data.items[0].statistics && data.items[0].statistics.viewCount;
    if (!views) throw new Error('no data');
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=60' },
      body: JSON.stringify({ views: Number(views) }),
    };
  } catch (e) {
    return { statusCode: 502, body: JSON.stringify({ error: 'unavailable' }) };
  }
};
