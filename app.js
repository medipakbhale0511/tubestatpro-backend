const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/api/channel/:id', async (req, res) => {
  const axios = require('axios');
  const API_KEY = process.env.YOUTUBE_API_KEY;

  const url = `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${req.params.id}&key=${API_KEY}`;
  const r = await axios.get(url);
  const c = r.data.items[0];

  res.json({
    title: c.snippet.title,
    subscribers: c.statistics.subscriberCount,
    views: c.statistics.viewCount
  });
});

app.listen(5000, () => {
  console.log('Backend running on port 5000');
});