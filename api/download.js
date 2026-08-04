const ytdl = require('@distube/ytdl-core');

export default async function handler(req, res) {
    const { videoId, format } = req.query;

    if (!videoId) {
        return res.status(400).json({ error: 'Video ID inahitajika' });
    }

    try {
        const url = `https://www.youtube.com/watch?v=${videoId}`;
        const info = await ytdl.getInfo(url);
        
        let targetFormat;
        if (format === 'mp3') {
            targetFormat = ytdl.chooseFormat(info.formats, { quality: 'highestaudio' });
        } else {
            targetFormat = ytdl.chooseFormat(info.formats, { quality: 'highestvideo', filter: 'videoandaudio' });
        }

        if (targetFormat && targetFormat.url) {
            return res.status(200).json({
                status: 'success',
                downloadUrl: targetFormat.url,
                title: info.videoDetails.title
            });
        } else {
            return res.status(500).json({ error: 'Haikupata link ya direct stream' });
        }
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
