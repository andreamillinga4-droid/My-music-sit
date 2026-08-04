export default async function handler(req, res) {
    const { videoId, format } = req.query;

    if (!videoId) {
        return res.status(400).json({ status: 'error', message: 'Video ID inahitajika' });
    }

    // List ya Piped instances za akiba
    const instances = [
        'https://pipedapi.kavin.rocks',
        'https://api.piped.private.coffee',
        'https://pipedapi.mha.fi'
    ];

    for (let instance of instances) {
        try {
            const response = await fetch(`${instance}/streams/${videoId}`);
            if (!response.ok) continue;
            
            const data = await response.json();

            if (format === 'mp3') {
                // Tafuta audio pekee (Audio stream)
                const audioStream = data.audioStreams.find(s => s.mimeType.includes('audio/mp4') || s.mimeType.includes('audio/webm'));
                if (audioStream && audioStream.url) {
                    return res.status(200).json({ status: 'success', downloadUrl: audioStream.url });
                }
            } else {
                // Tafuta video yenye sauti (Video stream)
                const videoStream = data.videoStreams.find(s => s.hasVideo && s.hasAudio && s.quality === '720p') || 
                                    data.videoStreams.find(s => s.hasVideo && s.hasAudio);
                if (videoStream && videoStream.url) {
                    return res.status(200).json({ status: 'success', downloadUrl: videoStream.url });
                }
            }
        } catch (e) {
            continue; // Jaribu instance inayofuata iki feli
        }
    }

    return res.status(500).json({ status: 'error', message: 'Imeshindwa kupata link. Jaribu tena baadae.' });
}

