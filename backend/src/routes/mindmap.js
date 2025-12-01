const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const MindMap = require('../MindMap');
const openaiUtil = require('../utils/groq');

router.post('/generate', auth, async (req, res) => {
  try {
    const { topic } = req.body;
    const map = await openaiUtil.generateMindMap(topic);
    const mm = new MindMap({ userId: req.user.id, topic, nodes: map.nodes, edges: map.edges });
    await mm.save();
    res.json(mm);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const maps = await MindMap.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(maps);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
