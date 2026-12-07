const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Немате пристап. Недостасува JWT токен.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'tajna_nutritrack_tajen_kluc');
    req.user = decoded; // { userId, role }
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Невалиден или истечен JWT токен.' });
  }
};

module.exports = { verifyToken };