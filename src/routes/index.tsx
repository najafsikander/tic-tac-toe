import { createFileRoute } from '@tanstack/react-router'
import GameSection from '@/components/GameSection'

export const Route = createFileRoute('/')({ component: App })
// TODO: POLISH THE GAME
function App() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-800 to-slate-900">
      <section className="max-w-3xl mx-auto p-4 text-center pt-[10vh]">
        <h2 className="text-3xl font-bold text-white mb-6 text-center">
          Welcome to Tic Tac Toe!
        </h2>
        <p className="text-lg text-gray-300 mb-4">
          This is a simple Tic Tac Toe game built with React and TanStack Router.
        </p>
        <p className="text-lg text-gray-300">
          Click on the squares to make your move. Enjoy playing!
        </p>
      </section>
      <GameSection />
    </div>
  )
}
