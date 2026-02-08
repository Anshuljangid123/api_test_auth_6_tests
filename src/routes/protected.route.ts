import { Router, Request, Response } from 'express'
// @ts-ignore
import { clerkAuth } from '../middleware/clerkAuth'

const router = Router()

// Protected endpoint
router.get('/protected', clerkAuth, (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'You are authenticated',
  })
})

export default router
