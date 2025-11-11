module.exports = function (req, res, next) {
  const accessCode = req.headers['x-access-code'];

  const VALID_ACCESS_CODE = process.env.ACCESS_CODE || 'LearnAndEarn2025';

  if (!accessCode) {
    return res.status(401).json({ message: 'Access code missing' });
  }

  if (accessCode !== VALID_ACCESS_CODE) {
    return res.status(403).json({ message: 'Invalid access code' });
  }

  next();
};
