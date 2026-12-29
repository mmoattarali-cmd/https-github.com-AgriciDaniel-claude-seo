import { useSyncExternalStore } from 'react'

const never = () => () => {}

/**
 * False while the browser takes over the prebuilt HTML, true afterwards. That
 * HTML knows nothing of ?filters, so anything read from the address's query
 * waits for this to turn true.
 */
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false)
