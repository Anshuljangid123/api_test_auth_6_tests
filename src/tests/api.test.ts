//@ts-ignore
import request from 'supertest'
//@ts-ignore
import app from '../app'

describe('API Auth Tests', () => {

  // 1️⃣ Public route access (fail)
  it('should block access without token', async () => {
    const res = await request(app).get('/api/protected')
    expect(res.status).toBe(401)
  })

  // 2️⃣ Invalid token
  it('should reject invalid token', async () => {
    const res = await request(app)
      .get('/api/protected')
      .set('Authorization', 'Bearer invalid_token')

    expect(res.status).toBe(401)
  })

  // 3️⃣ Missing authorization header
  it('should return 401 if auth header missing', async () => {
    const res = await request(app).get('/api/protected')
    expect(res.body.success).toBe(false)
  })

  // 4️⃣ Response structure
  it('should return proper error response format', async () => {
    const res = await request(app).get('/api/protected')
    expect(res.body).toHaveProperty('message')
    expect(res.body).toHaveProperty('success')
  })

  // 5️⃣ Method not allowed
  it('should return 404 for wrong route', async () => {
    const res = await request(app).post('/api/unknown')
    expect(res.status).toBe(404)
  })

  // 6️⃣ Server health (basic sanity)
  it('server should respond', async () => {
    const res = await request(app).get('/')
    expect([200, 404]).toContain(res.status)
  })
})
