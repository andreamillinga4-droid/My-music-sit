const yts = require('yt-search');

module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');

    const query = req.query.q;
    if (!query) {
        return res.status(400).json({ error: 'Tafadhali weka neno la kutafuta.' });
    }

    try {
        // Kutafuta matokeo mengi (page search)
        const r = await yts(query);
        
        // Chukua video hadi 120
        let videos = r.videos.slice(0, 120).map(v => ({
            id: v.videoId,
            title: v.title,
            author: v.author.name,
            timestamp: v.timestamp,
            ago: v.ago, // inasema lini ilipakiwa (mf. 2 hours ago, 1 day ago)
            views: v.views,
            url: v.url
        }));

        // Kupanga zilizotoka hivi karibuni zianzie juu (Newest First)
        videos.sort((a, b) => {
            const getDays = (agoStr) => {
                if (!agoStr) return 99999;
                if (agoStr.includes('second') || agoStr.includes('minute') || agoStr.includes('hour')) return 0;
                if (agoStr.includes('day')) return parseInt(agoStr) || 1;
                if (agoStr.includes('week')) return (parseInt(agoStr) || 1) * 7;
                if (agoStr.includes('month')) return (parseInt(agoStr) || 1) * 30;
                if (agoStr.includes('year')) return (parseInt(agoStr) || 1) * 365;
                return 9999;
            };
            return getDays(a.ago) - getDays(b.ago);
        });

        return res.status(200).json({ status: 'success', total: videos.length, data: videos });
    } catch (error) {
        return res.status(500).json({ error: 'Imefeli kuvuta data.' });
    }
};
