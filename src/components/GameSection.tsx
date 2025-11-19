import { useEffect, useState } from 'react'
import GameTile from './GameTile'
import type { FC } from 'react'

const GameSection: FC = () => {
  const [gameStarted, setGameStarted] = useState<boolean>(true)
  const [userTurn, setUserTurn] = useState<number>(0)
  const [gameTurns, setGameTurns] = useState<Array<any>>([])
  const victorySequences: Array<Array<number>> = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]

  function clickGameTile(tile: number) {
    

    setUserTurn((prev) => (prev === 0 ? 1 : 0))
    setGameTurns((turns) => [
      ...turns,
      {
        tile: tile,
        player: userTurn,
        mark: userTurn === 0 ? 'O' : 'X',
      },
    ])
  }

  useEffect(() => {
    console.log('Game Turns:', gameTurns)
    const lastTurn = gameTurns[gameTurns.length - 1]
    const filteredTurns = gameTurns
      .filter((turn) => turn.player === lastTurn?.player)
      .map((turn) => turn.tile)

    for (const sequence of victorySequences) {
      if (sequence.every((num) => filteredTurns.includes(num))) {
        setGameStarted(false)
        alert(`Player ${lastTurn.player + 1} Wins!`)
        return
      }
    }
  }, [gameTurns])

  return (
    <>
      <section className="max-w-3xl mx-auto p-4 text-center pt-4">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Game has {gameStarted === true ? 'Started' : 'Ended'}! It's{' '}
          {userTurn === 0 ? 'Player 1 Turn' : 'Player 2 Turn'}
        </h2>
        <div className="grid grid-cols-3 grid-rows-3 gap-0 max-w-xs mx-auto">
          {[...Array(9)].map((_, index) => (
            <GameTile
              key={index}
              gameStarted={gameStarted}
              playerTurn={userTurn}
              onClick={() => clickGameTile(index)}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default GameSection
