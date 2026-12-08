import { getRandomNumber } from '../utils.js'
import runGameLogic from '../index.js'

const DESCRIPTION = 'Answer "yes" if the number is even, otherwise answer "no".'

const isEven = number => number % 2 === 0

const getQuestionAndAnswer = () => {
  const number = getRandomNumber(1, 100)
  const correctAnswer = isEven(number) ? 'yes' : 'no'
  return [number, correctAnswer]
}

const runEvenGame = () => {
  runGameLogic(DESCRIPTION, getQuestionAndAnswer)
}

export default runEvenGame
