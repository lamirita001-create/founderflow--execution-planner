import express from 'express'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import { run, get } from '../database.js'

const router = express.Router()

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body

    const existing = await get('SELECT * FROM users WHERE email = ?', [email])
    if (existing) {
      return res.json({ success: false, message: 'Email already registered' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const userId = uuidv4()

    await run(
      'INSERT INTO users (id, name, email, password) VALUES (?, ?, ?, ?)',
      [userId, name, email, hashedPassword]
    )

    res.json({
      success: true,
      user: { id: userId, name, email }
    })
  } catch (error) {
    console.error('Signup error:', error)
    res.json({ success: false, message: 'Signup failed' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await get('SELECT * FROM users WHERE email = ?', [email])
    if (!user) {
      return res.json({ success: false, message: 'Invalid credentials' })
    }

    const validPassword = await bcrypt.compare(password, user.password)
    if (!validPassword) {
      return res.json({ success: false, message: 'Invalid credentials' })
    }

    res.json({
      success: true,
      user: { id: user.id, name: user.name, email: user.email }
    })
  } catch (error) {
    console.error('Login error:', error)
    res.json({ success: false, message: 'Login failed' })
  }
})

export default router