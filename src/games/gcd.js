import runGameLogic from '../index.js'
import { getRandomNumber } from '../utils.js'

const DESCRIPTION = 'Find the greatest common divisor of given numbers.'

const findGcd = (first, second) => {
  let dividend = first
  let divisor = second

  while (divisor !== 0) {
    const remainder = dividend % divisor
    dividend = divisor
    divisor = remainder
  }

  return dividend
}

const getQuestionAndAnswer = () => {
  const first = getRandomNumber(1, 100)
  const second = getRandomNumber(1, 100)
  const question = `${first} ${second}`
  const answer = findGcd(first, second)

  return [question, String(answer)]
}

const runGcdGame = () => {
  runGameLogic(DESCRIPTION, getQuestionAndAnswer)
}

export default runGcdGame
