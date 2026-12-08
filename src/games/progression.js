import runGameLogic from '../index.js'
import { getRandomNumber } from '../utils.js'

const DESCRIPTION = 'What number is missing in the progression?'

const getQuestionAndAnswer = () => {
  const first = getRandomNumber(1, 100)
  const difference = getRandomNumber(1, 10)
  const length = getRandomNumber(5, 10)
  const progression = []

  for (let index = 0; index < length; index += 1) {
    progression.push(first + difference * index)
  }

  const hiddenIndex = getRandomNumber(0, length - 1)
  const answer = progression[hiddenIndex]
  progression[hiddenIndex] = '..'

  return [progression.join(' '), String(answer)]
}

const runProgressionGame = () => {
  runGameLogic(DESCRIPTION, getQuestionAndAnswer)
}

export default runProgressionGame
