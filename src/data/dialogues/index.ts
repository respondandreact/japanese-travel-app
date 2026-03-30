import { ramenRestaurant } from './ramenRestaurant'
import { trainTicket } from './trainTicket'
import { hotelCheckin } from './hotelCheckin'
import { templeDirections } from './templeDirections'
import { konbini } from './konbini'
import type { Dialogue } from '../../types'

export const dialogues: Dialogue[] = [
  ramenRestaurant,
  trainTicket,
  hotelCheckin,
  templeDirections,
  konbini,
]

export const dialogueMap = Object.fromEntries(dialogues.map((d) => [d.id, d])) as Record<string, Dialogue>

export { ramenRestaurant, trainTicket, hotelCheckin, templeDirections, konbini }
