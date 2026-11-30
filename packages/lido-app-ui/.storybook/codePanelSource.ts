import type { Decorator } from '@storybook/react'
import { SNIPPET_RENDERED } from 'storybook/internal/docs-tools'
import { addons, useEffect } from 'storybook/internal/preview-api'

// The "Code" panel only gets a snippet from React's jsxDecorator, which skips
// stories whose custom `render` ignores args. For those, send the story's own
// source instead — the same code the Docs "Show code" block falls back to.
export const WithCodePanelSource: Decorator = (storyFn, context) => {
  const { __isArgsStory: isArgsStory, docs } = context.parameters
  const source = docs?.source ?? {}
  const skippedByJsx =
    source.type !== 'dynamic' &&
    (!isArgsStory || source.code || source.type === 'code')

  useEffect(() => {
    if (!skippedByJsx) return
    addons.getChannel().emit(SNIPPET_RENDERED, {
      id: context.id,
      source: source.code ?? source.originalSource ?? '',
      args: context.unmappedArgs,
    })
  })

  return storyFn()
}
