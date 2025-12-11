const Score = require('../models/Score');
const User = require('../models/User');

exports.postScore = async (req,res) => {
  const { score } = req.body;
  const userId = req.user.id;
  const username = req.user.username || 'Invitado';
  if(typeof score !== 'number') return res.status(400).json({ msg:'score invalid' });
  const rec = new Score({ userId, username, score });
  await rec.save();

  // actualizar highScore en user
  const user = await User.findById(userId);
  if(user){
    if(!user.progress) user.progress = {};
    user.progress.highScore = Math.max(user.progress.highScore || 0, score);
    await user.save();
  }

  return res.json({ msg:'saved' });
};

exports.getLeaderboard = async (req,res) => {
  const top = await Score.find().sort({ score: -1 }).limit(50).lean();
  return res.json(top);
};
