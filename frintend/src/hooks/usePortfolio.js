import { useContext } from 'react'
import { PortfolioContext } from '../portfolio-context'

export function usePortfolio() {
  const portfolio = useContext(PortfolioContext)

  if (!portfolio) {
    throw new Error('usePortfolio must be used inside PortfolioProvider')
  }

  return portfolio
}
