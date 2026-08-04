export default async function handler(req, res) {
    const { videoId, format } = req.query;

    if (!videoId) {
        return res.status(400).json({ status: 'error', message: 'Video ID inahitajika' });
    }

    try {
        // Njia ya 1: Inavuta direct stream kupitia Cobalt API
        const response = await fetch('https://api.cobalt.tools/api/json', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                url: `https://www.youtube.com/watch?v=${videoId}`,
                isAudioOnly: format === 'mp3'
            })
        });

        const data = await response.json();

        if (data && data.url) {
            return res.status(200).json({ status: 'success', downloadUrl: data.url });
        } else {
            // Njia ya 2 (Backup): Direct CDN Stream bila redirection
            const fallbackUrl = `https://yewtu.be/latest_version?id=${videoId}&itag=${format === 'mp3' ? '140' : '18'}`;
            return res.status(200).json({ status: 'success', downloadUrl: fallbackUrl });
        }
    } catch (error) {
        // Backup ya mwisho pindi server zikiwa busy
        const fallbackUrl = `https://yewtu.be/latest_version?id=${videoId}&itag=${format === 'mp3' ? '140' : '18'}`;
        return res.status(200).json({ status: 'success', downloadUrl: fallbackUrl });
    }
}
