import runGameLogic from '../index.js'
import { getRandomNumber } from '../utils.js'

const DESCRIPTION = 'Answer "yes" if given number is prime. Otherwise answer "no".'

const isPrime = (number) => {
  if (number < 2) {
    return false
  }

  for (let divisor = 2; divisor * divisor <= number; divisor += 1) {
    if (number % divisor === 0) {
      return false
    }
  }

  return true
}

const getQuestionAndAnswer = () => {
  const number = getRandomNumber(1, 100)
  const answer = isPrime(number) ? 'yes' : 'no'

  return [number, answer]
}

const runPrimeGame = () => {
  runGameLogic(DESCRIPTION, getQuestionAndAnswer)
}

export default runPrimeGame
