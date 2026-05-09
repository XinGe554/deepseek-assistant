exports.handler = async (event) => {
    const { text } = JSON.parse(event.body);
    const apiKey = process.env.ALIYUN_TTS_API_KEY;

    const res = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-to-speech/stream-synthesis', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'X-DashScope-Async': 'false'
        },
        body: JSON.stringify({
            model: 'cosyvoice-v2',
            input: { text: text },
            parameters: {
                voice: 'longxiaochun',
                format: 'mp3'
            }
        })
    });

    if (!res.ok) {
        return {
            statusCode: 500,
            body: 'TTS API 调用失败'
        };
    }

    const buffer = await res.buffer();
    return {
        statusCode: 200,
        headers: { 'Content-Type': 'audio/mpeg' },
        body: buffer.toString('base64'),
        isBase64Encoded: true
    };
};