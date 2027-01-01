import { useEffect, useState } from 'react'

// One hook for any "subscribeTo…" service function. deps = the arguments it needs.
export function useSubscription(subscribe, deps, initial = null) {
    const [data, setData] = useState(initial)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [metadata, setMetadata] = useState({ fromCache: false })
    
    useEffect(() => {
        if (deps.some((d) => d == null)) return // wait until e.g. user.uid exists

        setLoading(true)
        const unsubscribe = subscribe(
            ...deps,
            (value, meta = {}) => {
                setData(value)
                setMetadata(meta)
                setLoading(false)
            },
            (err) => {
                setError(err)
                setLoading(false)
            },
        )
        return unsubscribe
    }, deps)

    return { data, loading, error, metadata }
}