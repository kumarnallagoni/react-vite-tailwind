import { PolicyList } from './components/PolicyList'
import { PolicyProvider } from './store/PolicyProvider'

function App() {
  return (
    <PolicyProvider>
      <main className="min-h-screen bg-page px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <PolicyList />
        </div>
      </main>
    </PolicyProvider>
  )
}

export default App
