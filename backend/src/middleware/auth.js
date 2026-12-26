import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function signAdminToken(admin) {
  return jwt.sign(
    {
      sub: admin.id,
      email: admin.email,
      name: admin.name,
      role: 'admin',
    },
    env.jwtSecret,
    { expiresIn: '24h' }
  );
}

export function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Akses ditolak. Silakan login terlebih dahulu.' });
  }
  const token = header.slice(7).trim();
  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    req.admin = { id: decoded.sub, email: decoded.email, name: decoded.name };
    return next();
  } catch {
    return res.status(401).json({ message: 'Sesi admin telah berakhir atau tidak valid.' });
  }
}
