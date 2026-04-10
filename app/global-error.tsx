'use client' // Error boundaries must be Client Components
import * as Sentry from "@sentry/nextjs"
import { useEffect } from 'react'

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => {
      // Log the error to an error reporting service
      console.error(error)
      Sentry.captureException(error)
    }, [error])
   
  return (
    // global-error must include html and body tags
    <html>
      <body>
        <h2>Something went wrong!</h2>
        <button onClick={() => unstable_retry()}>Try again</button>
      </body>
    </html>
  )
}