import rtlPlugin from 'stylis-plugin-rtl'
import {CacheProvider} from '@emotion/react'
import createCache from '@emotion/cache'
import type {ReactNode} from 'react'

const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [rtlPlugin],
})

interface Props {
  children: ReactNode
}

export default function Rtl({children}: Readonly<Props>) {
  return <CacheProvider value={cacheRtl}>{children}</CacheProvider>
}
