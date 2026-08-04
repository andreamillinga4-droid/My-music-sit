const yts = require('yt-search');

module.exports = async (req, res) => {
    // Ruhusu maombi kutoka browser yoyote (CORS bypass)
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');

    const query = req.query.q;
    if (!query) {
        return res.status(400).json({ error: 'Tafadhali weka neno la kutafuta.' });
    }

    try {
        const r = await yts(query);
        const videos = r.videos.slice(0, 10).map(v => ({
            id: v.videoId,
            title: v.title,
            author: v.author.name,
            timestamp: v.timestamp,
            views: v.views
        }));

        return res.status(200).json({ status: 'success', data: videos });
    } catch (error) {
        return res.status(500).json({ error: 'Imefeli kuvuta data.' });
    }
};
