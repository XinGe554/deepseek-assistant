exports.handler = async (event) => {
    const { prompt } = JSON.parse(event.body);
    const apiKey = process.env.DEEPSEEK_API_KEY;

    const res = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [{ role: 'user', content: prompt }],
            stream: false
        })
    });
    const data = await res.json();

    if (!data.choices || !data.choices[0]) {
        return {
            statusCode: 500,
            body: JSON.stringify({ reply: 'API 返回异常，请检查 Key 或余额' })
        };
    }

    return {
        statusCode: 200,
        body: JSON.stringify({ reply: data.choices[0].message.content })
    };
};