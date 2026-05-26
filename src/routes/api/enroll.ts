import { createFileRoute } from '@tanstack/react-router'
import { getUser } from '@netlify/identity'
import { db } from '../../../db/index.js'
import { enrollments, courses, payments } from '../../../db/schema.js'
import { eq, and } from 'drizzle-orm'

export const Route = createFileRoute('/api/enroll')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const user = await getUser()
          if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 })

          const { courseId } = await request.json()

          const [existing] = await db.select()
            .from(enrollments)
            .where(and(eq(enrollments.userId, user.id), eq(enrollments.courseId, courseId)))

          if (existing) return Response.json({ error: 'Already enrolled' }, { status: 409 })

          const [course] = await db.select().from(courses).where(eq(courses.id, courseId))
          if (!course) return Response.json({ error: 'Course not found' }, { status: 404 })

          if (!course.isFree && Number(course.price) > 0) {
            return Response.json({ error: 'Payment required', price: course.price }, { status: 402 })
          }

          const [enrollment] = await db.insert(enrollments).values({
            userId: user.id,
            courseId,
          }).returning()

          return Response.json(enrollment, { status: 201 })
        } catch {
          return Response.json({ error: 'Failed to enroll' }, { status: 500 })
        }
      },
    },
  },
})
