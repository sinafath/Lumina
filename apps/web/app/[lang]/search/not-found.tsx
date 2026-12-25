import { getCurrentDictionary } from "@/shared/i18n/dictionaries"
import {
  ErrorDescription,
  ErrorEyebrow,
  ErrorPage,
  ErrorPanel,
  ErrorTitle,
} from "@/web/ui/styles/shares/Errors/Errors"

export default async function SearchNotFound() {
  const {
    dictionary: { common },
  } = await getCurrentDictionary()

  return (
    <ErrorPage>
      <ErrorPanel>
        <ErrorEyebrow>
          {common.search}
        </ErrorEyebrow>
        <ErrorTitle>
          {common.searchErrorTitle}
        </ErrorTitle>
        <ErrorDescription>
          {common.searchErrorDescription}
        </ErrorDescription>
      </ErrorPanel>
    </ErrorPage>
  )
}