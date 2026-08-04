export default async function handler(req, res) {
    const { videoId, format } = req.query;

    if (!videoId) {
        return res.status(400).json({ status: 'error', message: 'Video ID inahitajika' });
    }

    try {
        const response = await fetch('https://co.wuk.sh/api/json', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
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
        } else if (data && data.picker && data.picker.length > 0) {
            return res.status(200).json({ status: 'success', downloadUrl: data.picker[0].url });
        } else {
            return res.status(500).json({ status: 'error', message: 'Imeshindwa kupata link' });
        }
    } catch (error) {
        return res.status(500).json({ status: 'error', message: 'Tatizo la mtandao kwenye server' });
    }
}
