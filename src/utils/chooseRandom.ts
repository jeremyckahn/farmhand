import { randomStreamName } from '../enums.js'

import { chooseRandomIndex } from './chooseRandomIndex.js'

export const chooseRandom = <T>(list: T[], stream?: randomStreamName): T =>
  list[chooseRandomIndex(list, stream)]
