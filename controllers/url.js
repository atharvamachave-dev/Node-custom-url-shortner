const shortid = require('shortid');
const URL = require('../models/url');

const handleGenerateNewShortURL = async (req, res) => {
  const body = req.body;

  if (!body.url) {
    return res.status(400).json({ err: 'url is required' });
  }
  const shortId = shortid();
  await URL.create({
    shortId: shortId,
    redirectURL: body.url,
    visitHistory: [],
  });
  return res.json({ id: shortId });
};

const handleGetAnalytics = async (req, res) => {
  const shortId = req.params.shortId;
  const result = await URL.findOne({ shortId });
  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
};

module.exports = {
  handleGenerateNewShortURL,
  handleGetAnalytics,
};
