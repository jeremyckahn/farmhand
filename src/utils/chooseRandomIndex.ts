import { random } from '../common/utils.js'
import { randomStreamName } from '../enums.js'

export const chooseRandomIndex = <T>(
  list: T[],
  stream?: randomStreamName
): number =>
  // TODO: Fix statistical bias by using Math.floor(random() * list.length).
  Math.round(random(stream) * (list.length - 1))
