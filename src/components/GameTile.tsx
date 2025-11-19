import type { FC } from 'react'

type Props = {
}
const GameTile: FC<Props> = () => {
  return (
    <>
      <div
        className="w-full h-[12vh] border border-white flex items-center justify-center text-4xl text-white cursor-pointer hover:bg-gray-700"
      ></div>
    </>
  )
}

export default GameTile
