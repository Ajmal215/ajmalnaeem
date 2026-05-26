import { createFileRoute } from '@tanstack/react-router'
import { getUser } from '@netlify/identity'
import { db } from '../../../db/index.js'
import { courses } from '../../../db/schema.js'
import { eq } from 'drizzle-orm'

export const Route = createFileRoute('/api/courses')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        try {
          const url = new URL(request.url)
          const category = url.searchParams.get('category')
          const limit = parseInt(url.searchParams.get('limit') || '20')

          let query = db.select().from(courses).limit(limit)
          const result = await query
          return Response.json(result)
        } catch {
          return Response.json({ error: 'Failed to fetch courses' }, { status: 500 })
        }
      },
      POST: async ({ request }) => {
        try {
          const user = await getUser()
          if (!user || (!user.roles?.includes('admin') && !user.roles?.includes('instructor'))) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 })
          }
          const body = await request.json()
          const [course] = await db.insert(courses).values({
            title: body.title,
            slug: body.slug,
            description: body.description || '',
            thumbnail: body.thumbnail || '',
            instructorId: user.id,
            instructorName: user.name || user.email,
            price: body.price?.toString() || '0',
            isFree: body.isFree ?? body.price === 0,
            category: body.category || '',
          }).returning()
          return Response.json(course, { status: 201 })
        } catch {
          return Response.json({ error: 'Failed to create course' }, { status: 500 })
        }
      },
    },
  },
})
