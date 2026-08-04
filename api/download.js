export default async function handler(req, res) {
    const { videoId, format } = req.query;

    if (!videoId) {
        return res.status(400).json({ status: 'error', message: 'Video ID inahitajika' });
    }

    try {
        // Inatumia Cobalt API rasmi bila Invidious/yewtu proxies
        const response = await fetch('https://api.cobalt.tools/api/json', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0'
            },
            body: JSON.stringify({
                url: `https://www.youtube.com/watch?v=${videoId}`,
                isAudioOnly: format === 'mp3',
                aFormat: 'mp3'
            })
        });

        const data = await response.json();

        if (data && data.url) {
            return res.status(200).json({ status: 'success', downloadUrl: data.url });
        } else if (data && data.picker) {
            // Kama video ina vigezo vingi
            return res.status(200).json({ status: 'success', downloadUrl: data.picker[0].url });
        } else {
            return res.status(500).json({ status: 'error', message: 'Haikupata link ya kupakulia' });
        }
    } catch (error) {
        return res.status(500).json({ status: 'error', message: error.message });
    }
}
