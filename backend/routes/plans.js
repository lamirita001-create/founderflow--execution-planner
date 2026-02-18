import express from 'express'
import { v4 as uuidv4 } from 'uuid'
import { run, get, all } from '../database.js'
import { generatePlan } from '../services/ai.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const { userId } = req.query
    const plans = await all(
      'SELECT id, title, description, created_at as createdAt FROM plans WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    )
    res.json({ success: true, plans })
  } catch (error) {
    console.error('Get plans error:', error)
    res.json({ success: false, message: 'Failed to fetch plans' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const plan = await get('SELECT * FROM plans WHERE id = ?', [req.params.id])
    if (!plan) {
      return res.json({ success: false, message: 'Plan not found' })
    }

    res.json({
      success: true,
      plan: {
        id: plan.id,
        userId: plan.user_id,
        title: plan.title,
        description: plan.description,
        data: JSON.parse(plan.data),
        createdAt: plan.created_at,
        updatedAt: plan.updated_at
      }
    })
  } catch (error) {
    console.error('Get plan error:', error)
    res.json({ success: false, message: 'Failed to fetch plan' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { userId, title, description } = req.body
    const planId = uuidv4()

    const generatedData = generatePlan(title, description)

    await run(
      'INSERT INTO plans (id, user_id, title, description, data) VALUES (?, ?, ?, ?, ?)',
      [planId, userId, title, description, JSON.stringify(generatedData)]
    )

    const plan = await get('SELECT * FROM plans WHERE id = ?', [planId])

    res.json({
      success: true,
      plan: {
        id: plan.id,
        userId: plan.user_id,
        title: plan.title,
        description: plan.description,
        data: JSON.parse(plan.data),
        createdAt: plan.created_at
      }
    })
  } catch (error) {
    console.error('Create plan error:', error)
    res.json({ success: false, message: 'Failed to create plan' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const { data } = req.body
    await run(
      'UPDATE plans SET data = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [JSON.stringify(data), req.params.id]
    )
    res.json({ success: true })
  } catch (error) {
    console.error('Update plan error:', error)
    res.json({ success: false, message: 'Failed to update plan' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await run('DELETE FROM plans WHERE id = ?', [req.params.id])
    res.json({ success: true })
  } catch (error) {
    console.error('Delete plan error:', error)
    res.json({ success: false, message: 'Failed to delete plan' })
  }
})

export default router