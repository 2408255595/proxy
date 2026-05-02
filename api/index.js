const axios = require('axios');

module.exports = async (req, res) => {
    const { url } = req.query;
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

    if (!url) return res.status(200).send("隧道就绪");

    try {
        const response = await axios.get(url, {
            headers: { 
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                'Referer': 'https://cash.yeepay.com/' 
            },
            responseType: 'arraybuffer'
        });
        res.status(200).send(response.data);
    } catch (e) {
        res.status(500).send("转发失败：" + e.message);
    }
};
