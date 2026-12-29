import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'
import { site } from './config/site'

export { images } from './data/images.generated'
export { getOrderData } from './lib/order-data'
export { getSeo, getStructuredData, prerenderPaths } from './lib/seo'
export { site }

export const render = (url: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
