import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ForwardRefRenderFunction,
  type HTMLAttributes,
  type ComponentPropsWithRef,
  type ElementType,
  type ReactElement,
  type Ref,
} from 'react'

/** Own props plus `as` and the props of the rendered element or component. */
export type PolymorphicProps<E extends ElementType, P> = P & { as?: E } & Omit<
    ComponentPropsWithoutRef<E>,
    keyof P | 'as'
  >

/** Call signature for a `forwardRef` component cast to follow its `as` prop. Intrinsic tags take `Ref<HTMLElement>` so existing `useRef<HTMLElement>` callers keep compiling. The trailing non-generic overload keeps `ComponentProps`/`ElementRef` inference and untyped `as` callers working. */
export type PolymorphicComponent<D extends ElementType, P> = (<
  E extends ElementType = D,
>(
  props: PolymorphicProps<E, P> & {
    ref?: E extends string ? Ref<HTMLElement> : ComponentPropsWithRef<E>['ref']
  },
) => ReactElement | null) &
  ((
    props: Omit<HTMLAttributes<HTMLElement>, keyof P> &
      P & { as?: ElementType; ref?: Ref<HTMLElement> },
  ) => ReactElement | null) & { displayName?: string }

/** `forwardRef` that types the result by its `as` prop; keep the default tag in the render's `as: Tag = 'div'`. Annotate the render's props with an in-file `Omit<HTMLAttributes<HTMLElement>, keyof Own> & Own` alias: react-docgen can't resolve a shared generic one. */
export const polymorphic = <D extends ElementType, P>(
  displayName: string,
  render: ForwardRefRenderFunction<
    HTMLElement,
    Omit<HTMLAttributes<HTMLElement>, keyof P> & P & { as?: ElementType }
  >,
) => {
  const component = forwardRef(render)
  component.displayName = displayName
  return component as unknown as PolymorphicComponent<D, P>
}
