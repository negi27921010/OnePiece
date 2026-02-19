import { useState, useCallback } from 'react'

const MIN = 1
const MAX = 100

function randomSecret() {
  return Math.floor(Math.random() * (MAX - MIN + 1)) + MIN
}

export default function GuessGame() {
  const [secret, setSecret] = useState(() => randomSecret())
  const [attempts, setAttempts] = useState(0)
  const [guess, setGuess] = useState('')
  const [message, setMessage] = useState(null)
  const [won, setWon] = useState(false)

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault()
      const num = parseInt(guess, 10)
      if (Number.isNaN(num) || num < MIN || num > MAX) {
        setMessage({ text: `Enter a number between ${MIN} and ${MAX}`, type: 'error' })
        return
      }
      setAttempts((a) => a + 1)
      if (num === secret) {
        setMessage({ text: `You got it! The number was ${secret}.`, type: 'win' })
        setWon(true)
        setGuess('')
        return
      }
      if (num < secret) {
        setMessage({ text: 'Too low. Try higher.', type: 'low' })
      } else {
        setMessage({ text: 'Too high. Try lower.', type: 'high' })
      }
      setGuess('')
    },
    [guess, secret]
  )

  const handlePlayAgain = useCallback(() => {
    setSecret(randomSecret())
    setAttempts(0)
    setGuess('')
    setMessage(null)
    setWon(false)
  }, [])

  return (
    <div className="guess-game">
      <h1>Guess the Number</h1>
      <p className="subtitle">I'm thinking of a number between {MIN} and {MAX}.</p>

      {!won ? (
        <form onSubmit={handleSubmit} className="guess-form">
          <input
            type="number"
            min={MIN}
            max={MAX}
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Your guess"
            className="guess-input"
            autoFocus
          />
          <button type="submit" className="btn btn-guess">
            Guess
          </button>
        </form>
      ) : (
        <div className="again">
          <p className="attempts">
            {attempts} {attempts === 1 ? 'attempt' : 'attempts'}
          </p>
          <button type="button" className="btn btn-again" onClick={handlePlayAgain}>
            Play Again
          </button>
        </div>
      )}

      {message && (
        <p className={`message message-${message.type}`} role="status">
          {message.text}
        </p>
      )}

      {attempts > 0 && !won && (
        <p className="attempts">Attempts: {attempts}</p>
      )}
    </div>
  )
}
