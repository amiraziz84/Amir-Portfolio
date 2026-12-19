import { useCallback, useEffect, useState } from 'react'
import { apiRequest } from './api'
import { PortfolioContext } from './portfolio-context'

function DataState({ children, error, onRetry, status }) {
  if (status === 'loading') {
    return (
      <main className="grid min-h-screen place-items-center bg-[#030611] px-5 text-center text-slate-200">
        <p role="status">Loading portfolio data...</p>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="grid min-h-screen place-items-center bg-[#030611] px-5 text-center text-slate-200">
        <div className="max-w-lg">
          <h1 className="text-xl font-bold text-white">Portfolio data could not be loaded</h1>
          <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-5 rounded-full bg-violet-600 px-5 py-2 text-sm font-semibold text-white hover:bg-violet-500"
          >
            Try again
          </button>
        </div>
      </main>
    )
  }

  return children
}

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [requestNumber, setRequestNumber] = useState(0)
  const retry = useCallback(() => {
    setStatus('loading')
    setError('')
    setRequestNumber((number) => number + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    apiRequest('/portfolio', { signal: controller.signal })
      .then((data) => {
        if (active) {
          setPortfolio(data)
          setStatus('loaded')
        }
      })
      .catch((requestError) => {
        if (active && requestError.name !== 'AbortError') {
          setError(requestError.message)
          setStatus('error')
        }
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [requestNumber])

  return (
    <PortfolioContext.Provider value={portfolio}>
      <DataState status={status} error={error} onRetry={retry}>
        {children}
      </DataState>
    </PortfolioContext.Provider>
  )
}
