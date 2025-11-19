import { Link } from '@tanstack/react-router'

export default function Header() {

  return (
    <>
      <header className="p-4 flex items-center bg-gray-800 text-white shadow-lg">
        <h1 className="ml-4 text-xl font-semibold">
          <Link to="/">
            <h1 className='font-medium text-2xl'>Tic Tac Toe</h1>
          </Link>
        </h1>
      </header>
    </>
  )
}
