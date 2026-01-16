import { Request, Response, NextFunction } from 'express'
import { verifyToken } from '../utils/jwt.js'

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header) return res.status(401).json({ error: 'Missing token' })

  const token = header.split(' ')[1]
  try {
    const payload = verifyToken(token)
    // @ts-ignore
    req.userId = payload.userId
    next()
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
}
