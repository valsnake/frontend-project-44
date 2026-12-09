import readlineSync from 'readline-sync'
import sayGreeting from './cli.js'

const ROUNDS_COUNT = 3

const runGameLogic = (description, getQuestionAndAnswer) => {
  const name = sayGreeting()
  console.log(description)

  for (let round = 0; round < ROUNDS_COUNT; round += 1) {
    const [question, correctAnswer] = getQuestionAndAnswer()
    console.log(`Question: ${question}`)
    const answer = readlineSync.question('Your answer: ')

    if (answer !== correctAnswer) {
      console.log(`'${answer}' is the wrong answer ;(. The correct answer was '${correctAnswer}'.`)
      console.log(`Let's try again, ${name}!`)
      return
    }

    console.log('Correct!')
  }

  console.log(`Congratulations, ${name}!`)
}

export default runGameLogic
