import { Circle,X } from 'lucide-react';
import { useState } from 'react'
import type { FC } from 'react'

type Props = {
    gameStarted?: boolean
    playerTurn: number
    onClick: () => void
}
const GameTile: FC<Props> = ({ gameStarted, playerTurn, onClick }) => {
  const [isClicked, setIsClicked] = useState<boolean>(false);
  const [playerTurnState, setPlayerTurnState] = useState<number | null>(null);

  const handleClick = () => {
    if (isClicked || !gameStarted) return;
    setIsClicked(true);
    setPlayerTurnState(playerTurn);
    onClick();

  }
  return (
    <>
      <div
        onClick={handleClick}
        className="w-full h-[12vh] border border-white flex items-center justify-center text-4xl text-white cursor-pointer hover:bg-gray-700"
      >
        {isClicked ? (
            playerTurnState == 0 ? <Circle size={48} /> : <X size={48} />
        ) : null}
      </div>
    </>
  )
}

export default GameTile
