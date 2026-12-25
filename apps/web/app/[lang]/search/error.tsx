"use client"

import { useEffect } from "react"
import { useDictionary } from "@/ui/lib/hooks/useDictionary"
import { Button } from "@/ui/components/Buttons"
import {
  ErrorDescription,
  ErrorEyebrow,
  ErrorPage,
  ErrorPanel,
  ErrorTitle,
} from "@/web/ui/styles/shares/Errors/Errors"

type SearchErrorProps = {
  error: Error & { digest?: string }
  retry: () => void
}

export default function SearchError({ error, retry }: SearchErrorProps) {
  const {dictionary } = useDictionary()
  const copy = dictionary.common

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <ErrorPage>
      <ErrorPanel>
        <ErrorEyebrow>
          Lumina
        </ErrorEyebrow>
        <ErrorTitle className="text-primary-200">
          {copy.searchFailureTitle}
        </ErrorTitle>
        <ErrorDescription>
          {copy.searchFailureDescription}
        </ErrorDescription>
        <Button
          hasArrowIcon
          size="small"
          onClick={retry}
        >
          {copy.tryAgain}
        </Button>
      </ErrorPanel>
    </ErrorPage>
  )
}