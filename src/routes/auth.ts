import { Router } from 'express'
import prisma from '../utils/prisma.js'
import bcrypt from 'bcrypt'
import { signToken } from '../utils/jwt.js'

const router = Router()

// Register
router.post('/register', async (req, res) => {
  const { email, username, password } = req.body
  if (!email || !username || !password) return res.status(400).json({ error: 'Missing fields' })

  const hash = await bcrypt.hash(password, 10)
  try {
    const user = await prisma.user.create({
      data: { email, username, password: hash }
    })
    const token = signToken(user.id)
    res.json({ user: { id: user.id, email, username }, token })
  } catch (err) {
    res.status(400).json({ error: 'User exists or invalid data' })
  }
})

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' })

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return res.status(401).json({ error: 'Invalid credentials' })

  const match = await bcrypt.compare(password, user.password)
  if (!match) return res.status(401).json({ error: 'Invalid credentials' })

  const token = signToken(user.id)
  res.json({ user: { id: user.id, email: user.email, username: user.username }, token })
})

export default router
