export default async function handler(req, res) {
    const { videoId, format } = req.query;

    if (!videoId) {
        return res.status(400).json({ status: 'error', message: 'Video ID inahitajika' });
    }

    const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;

    try {
        // Inatumia Cobalt Public API Instance
        const apiResponse = await fetch('https://co.wuk.sh/api/json', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                url: videoUrl,
                isAudioOnly: format === 'mp3',
                aFormat: 'mp3',
                vQuality: '720'
            })
        });

        const data = await apiResponse.json();

        if (data && data.url) {
            return res.status(200).json({ status: 'success', downloadUrl: data.url });
        } else {
            // Njia mbadala ya dharura kupitia Invidious Stream
            const directStream = `https://invidious.nerdvpn.de/latest_version?id=${videoId}&itag=${format === 'mp3' ? '140' : '18'}`;
            return res.status(200).json({ status: 'success', downloadUrl: directStream });
        }
    } catch (error) {
        const directStream = `https://invidious.nerdvpn.de/latest_version?id=${videoId}&itag=${format === 'mp3' ? '140' : '18'}`;
        return res.status(200).json({ status: 'success', downloadUrl: directStream });
    }
}
