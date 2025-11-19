import { useState } from 'react'
import GameTile from './GameTile'
import type { FC } from 'react'


const GameSection: FC = () => {
  const [userTurn, setUserTurn] = useState<number>(0)
  return (
    <>
      <section className="max-w-3xl mx-auto p-4 text-center pt-4">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          {userTurn === 0 ? 'Player 1 Turn' : 'Player 2 Turn'}
        </h2>
        <div className="grid grid-cols-3 grid-rows-3 gap-0 max-w-xs mx-auto">
            {[...Array(9)].map((_, index) => (
                <GameTile key={index}/>
            ))}
        </div>
      </section>
    </>
  )
}

export default GameSection
