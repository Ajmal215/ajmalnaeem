import {
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  boolean,
  numeric,
  pgEnum,
} from 'drizzle-orm/pg-core'

export const difficultyEnum = pgEnum('difficulty', ['beginner', 'intermediate', 'advanced'])
export const courseStatusEnum = pgEnum('course_status', ['draft', 'published', 'archived'])
export const enrollmentStatusEnum = pgEnum('enrollment_status', ['active', 'completed', 'cancelled'])
export const paymentStatusEnum = pgEnum('payment_status', ['pending', 'completed', 'failed', 'refunded'])

export const courses = pgTable('courses', {
  id: serial().primaryKey(),
  title: text().notNull(),
  slug: text().notNull().unique(),
  description: text().notNull().default(''),
  thumbnail: text().notNull().default(''),
  instructorId: text('instructor_id').notNull(),
  instructorName: text('instructor_name').notNull().default(''),
  price: numeric().notNull().default('0'),
  isFree: boolean('is_free').notNull().default(false),
  difficulty: difficultyEnum().notNull().default('beginner'),
  category: text().notNull().default(''),
  status: courseStatusEnum().notNull().default('draft'),
  durationHours: integer('duration_hours').notNull().default(0),
  totalLessons: integer('total_lessons').notNull().default(0),
  enrollmentCount: integer('enrollment_count').notNull().default(0),
  rating: numeric().notNull().default('0'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
})

export const lessons = pgTable('lessons', {
  id: serial().primaryKey(),
  courseId: integer('course_id').notNull().references(() => courses.id),
  title: text().notNull(),
  description: text().notNull().default(''),
  videoUrl: text('video_url').notNull().default(''),
  videoType: text('video_type').notNull().default('youtube'),
  duration: integer().notNull().default(0),
  orderIndex: integer('order_index').notNull().default(0),
  isFreePreview: boolean('is_free_preview').notNull().default(false),
  resourceUrl: text('resource_url').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow(),
})

export const enrollments = pgTable('enrollments', {
  id: serial().primaryKey(),
  userId: text('user_id').notNull(),
  courseId: integer('course_id').notNull().references(() => courses.id),
  status: enrollmentStatusEnum().notNull().default('active'),
  progress: integer().notNull().default(0),
  enrolledAt: timestamp('enrolled_at').defaultNow(),
  completedAt: timestamp('completed_at'),
})

export const lessonProgress = pgTable('lesson_progress', {
  id: serial().primaryKey(),
  userId: text('user_id').notNull(),
  lessonId: integer('lesson_id').notNull().references(() => lessons.id),
  courseId: integer('course_id').notNull().references(() => courses.id),
  completed: boolean().notNull().default(false),
  watchedSeconds: integer('watched_seconds').notNull().default(0),
  completedAt: timestamp('completed_at'),
})

export const payments = pgTable('payments', {
  id: serial().primaryKey(),
  userId: text('user_id').notNull(),
  courseId: integer('course_id').notNull().references(() => courses.id),
  amount: numeric().notNull(),
  currency: text().notNull().default('usd'),
  status: paymentStatusEnum().notNull().default('pending'),
  stripeSessionId: text('stripe_session_id'),
  stripePaymentIntentId: text('stripe_payment_intent_id'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
})

export const reviews = pgTable('reviews', {
  id: serial().primaryKey(),
  userId: text('user_id').notNull(),
  courseId: integer('course_id').notNull().references(() => courses.id),
  rating: integer().notNull(),
  comment: text().notNull().default(''),
  createdAt: timestamp('created_at').defaultNow(),
})

export const announcements = pgTable('announcements', {
  id: serial().primaryKey(),
  title: text().notNull(),
  content: text().notNull(),
  authorId: text('author_id').notNull(),
  courseId: integer('course_id').references(() => courses.id),
  createdAt: timestamp('created_at').defaultNow(),
})
