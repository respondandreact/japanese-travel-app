import { greetings } from './lessons/greetings'
import { restaurant } from './lessons/restaurant'
import { train } from './lessons/train'
import { hotel } from './lessons/hotel'
import { shopping } from './lessons/shopping'
import { emergencies } from './lessons/emergencies'
import type { Lesson, CategoryId } from '../types'

export const lessons: Lesson[] = [
  greetings,
  restaurant,
  train,
  hotel,
  shopping,
  emergencies,
]

export const lessonMap: Record<CategoryId, Lesson> = {
  greetings,
  restaurant,
  train,
  hotel,
  shopping,
  emergencies,
}

export function getLessonById(id: CategoryId): Lesson | undefined {
  return lessonMap[id]
}

export function getAllPhrases() {
  return lessons.flatMap((lesson) => lesson.phrases)
}

export { greetings, restaurant, train, hotel, shopping, emergencies }
