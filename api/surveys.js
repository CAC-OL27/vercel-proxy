// api/surveys.js
export default async function handler(req, res) {
  // 设置 CORS 头，允许任何来源访问
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  // 你的腾讯文档 JSON 地址（请替换为正确的）
  const targetUrl = 'https://docs.qq.com/smartsheet/DSG1NZGF0RXhWc0pj.json?tab=ss_3waav7';

  try {
    const response = await fetch(targetUrl);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch data' });
  }

}
