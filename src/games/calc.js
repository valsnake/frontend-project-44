import runGameLogic from '../index.js'
import { getRandomNumber } from '../utils.js'

const DESCRIPTION = 'What is the result of the expression?'
const OPERATORS = ['+', '-', '*']

const calculate = (left, operator, right) => {
  switch (operator) {
    case '+':
      return left + right
    case '-':
      return left - right
    case '*':
      return left * right
    default:
      throw new Error(`Unknown operator: ${operator}`)
  }
}

const getQuestionAndAnswer = () => {
  const left = getRandomNumber(1, 100)
  const right = getRandomNumber(1, 100)
  const operator = OPERATORS[getRandomNumber(0, OPERATORS.length - 1)]
  const question = `${left} ${operator} ${right}`
  const answer = calculate(left, operator, right)

  return [question, String(answer)]
}

const runCalcGame = () => {
  runGameLogic(DESCRIPTION, getQuestionAndAnswer)
}

export default runCalcGame
