import {
  forwardRef,
  useId,
  useRef,
  type ChangeEvent,
  type InputHTMLAttributes,
  type MouseEvent,
  type MouseEventHandler,
  type ReactNode,
} from 'react'

import cn from 'classnames'
import {
  Field,
  FieldError,
  getFieldDescribedBy,
  resolveFieldError,
  type FieldDataTestId,
} from '../field/Field'
import { useMergedRef } from '../hooks'
import { IconLockKeyhole } from '../icons'
import { InfoTooltip } from '../info-tooltip'
import { Skeleton } from '../skeleton'
import { Tag } from '../tag'
import { Tooltip, type TooltipPosition } from '../tooltip'

import styles from './RichInput.module.css'
import { sanitizeDecimal } from './sanitizeDecimal'

export type RichInputDataTestId = FieldDataTestId & {
  input?: string
  secondaryValue?: string
  balance?: string
  maxButton?: string
  lock?: string
}

export type RichInputLabels = {
  /** Accessible name of the lock icon when `lockedTooltip` is set. */
  locked?: string
  /** Content of the Max button. */
  max?: ReactNode
}

const DEFAULT_LABELS: Required<RichInputLabels> = {
  locked: 'Locked',
  max: 'Max',
}

export type RichInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: ReactNode
  /** Info icon next to the label. */
  tooltip?: ReactNode
  description?: ReactNode
  /** Fiat equivalent, bottom left; replaced by the error message while there is one. */
  secondaryValue?: ReactNode
  /** Wallet balance, bottom right. */
  balance?: ReactNode
  /** Slot for a `TokenSelector`. */
  tokenSelector?: ReactNode
  /** Marks the card invalid; a node is also shown as the message inside the card, in place of `secondaryValue`. */
  error?: ReactNode | boolean
  showMaxButton?: boolean
  onMaxClick?: MouseEventHandler<HTMLButtonElement>
  /** Dims the Max shortcut, leaving the field editable. */
  maxDisabled?: boolean
  /** Explains what Max actually fills in. */
  maxTooltip?: ReactNode
  /** @deprecated Will be removed in the next major. */
  maxTooltipPosition?: TooltipPosition
  /** Value can't be edited. */
  locked?: boolean
  /** Tooltip on the lock icon. */
  lockedTooltip?: ReactNode
  /** Built-in texts, for i18n. */
  labels?: RichInputLabels
  /** Swaps the amount for a skeleton, hides the fiat line and makes the field read-only without Max. */
  loading?: boolean
  /** Max fraction digits; extra digits are dropped as you type or paste. `0` allows whole numbers only. */
  decimals?: number
  dataTestId?: RichInputDataTestId
}

const noop = () => undefined

/** Amount field for supply and borrow forms: token picker, fiat equivalent, balance and a Max shortcut in one card; input is filtered to decimals as you type. `disabled` dims the card and hides Max; `locked` makes it read-only without Max; `loading` shows a skeleton for the amount and hides the fiat line. */
export const RichInput = forwardRef<HTMLInputElement, RichInputProps>(
  (
    {
      label,
      tooltip,
      description,
      secondaryValue,
      balance,
      tokenSelector,
      error,
      showMaxButton = true,
      onMaxClick,
      maxDisabled,
      maxTooltip,
      maxTooltipPosition = 'bottom-left',
      onChange,
      className,
      id,
      disabled,
      locked,
      lockedTooltip,
      labels,
      loading,
      readOnly,
      decimals,
      dataTestId,
      'aria-describedby': ariaDescribedBy,
      'aria-busy': ariaBusy,
      'aria-invalid': ariaInvalid,
      ...inputProps
    },
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement | null>(null)
    const fallbackId = useId()
    const inputId = id ?? fallbackId

    const setRefs = useMergedRef(inputRef, ref)

    const {
      hasError,
      message: errorMessage,
      hasMessage: hasErrorMessage,
    } = resolveFieldError(error)
    const showMax = showMaxButton && !disabled && !locked && !loading
    const showSecondary = secondaryValue != null && !loading && !hasErrorMessage
    const hasBottomRow =
      hasErrorMessage || showSecondary || balance != null || showMax

    const maxTag = (
      <Tag
        as='button'
        dataTestId={{ root: dataTestId?.maxButton }}
        onClick={onMaxClick ?? noop}
        disabled={maxDisabled}
      >
        {labels?.max ?? DEFAULT_LABELS.max}
      </Tag>
    )

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      const { value: rawValue, selectionStart } = event.target
      const { value: sanitized, caret } = sanitizeDecimal(
        rawValue,
        selectionStart,
        decimals,
      )

      if (sanitized !== rawValue) {
        // Rewrite the DOM value before bubbling up so the parent (controlled
        // or not) only ever sees the clean value and no invalid char sticks.
        event.target.value = sanitized
        if (caret != null) event.target.setSelectionRange(caret, caret)
      }

      onChange?.(event)
    }

    const handleRootClick = (event: MouseEvent<HTMLDivElement>) => {
      if (!(event.target instanceof Element)) return
      if (
        event.target.closest(
          'button, input, label, [role="listbox"], [tabindex]',
        )
      ) {
        return
      }
      inputRef.current?.focus()
    }

    return (
      <Field
        id={inputId}
        description={description}
        fit
        className={className}
        dataTestId={dataTestId}
      >
        {/*
        Clicking the padding around the field focuses it — a pointer convenience
        on top of the real control. Keyboard users tab straight to the input.
      */}
        {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
        <div
          className={cn(
            styles.card,
            hasError && styles.error,
            locked && styles.locked,
            loading && styles.loading,
          )}
          onClick={handleRootClick}
        >
          {label != null || locked ? (
            <span className={styles.labelRow}>
              {label != null ? (
                <>
                  <label
                    data-testid={dataTestId?.label}
                    className={styles.label}
                    htmlFor={inputId}
                  >
                    {label}
                  </label>
                  {tooltip != null ? (
                    <InfoTooltip
                      content={tooltip}
                      size='xl'
                      dataTestId={{
                        root: dataTestId?.tooltip,
                        content: dataTestId?.tooltipContent,
                      }}
                    />
                  ) : null}
                </>
              ) : null}
              {locked ? (
                lockedTooltip != null ? (
                  <InfoTooltip
                    icon={<IconLockKeyhole aria-hidden='true' />}
                    size='xl'
                    aria-label={labels?.locked ?? DEFAULT_LABELS.locked}
                    content={lockedTooltip}
                    className={styles.lock}
                    dataTestId={{ root: dataTestId?.lock }}
                  />
                ) : (
                  <IconLockKeyhole
                    aria-hidden='true'
                    className={cn(styles.lock, styles.lockIcon)}
                    data-testid={dataTestId?.lock}
                  />
                )
              ) : null}
            </span>
          ) : null}
          <div className={styles.amountRow}>
            <span className={styles.amount}>
              <input
                inputMode={decimals === 0 ? 'numeric' : 'decimal'}
                autoComplete='off'
                autoCorrect='off'
                spellCheck={false}
                data-testid={dataTestId?.input}
                {...inputProps}
                ref={setRefs}
                id={inputId}
                className={styles.input}
                disabled={disabled}
                readOnly={locked || loading || readOnly}
                aria-busy={loading || ariaBusy || undefined}
                aria-invalid={hasError || ariaInvalid || undefined}
                aria-describedby={getFieldDescribedBy(
                  inputId,
                  error,
                  description,
                  ariaDescribedBy,
                )}
                onChange={handleChange}
              />
              {loading ? (
                <Skeleton variant='text' className={styles.amountSkeleton} />
              ) : null}
            </span>
            {tokenSelector != null ? (
              <div className={styles.token}>{tokenSelector}</div>
            ) : null}
          </div>
          {hasBottomRow ? (
            <div
              className={cn(
                styles.bottomRow,
                hasErrorMessage && styles.bottomRowWithError,
              )}
            >
              {hasErrorMessage ? (
                <FieldError id={inputId} dataTestId={dataTestId?.error}>
                  {errorMessage}
                </FieldError>
              ) : showSecondary ? (
                <span
                  data-testid={dataTestId?.secondaryValue}
                  className={styles.secondary}
                >
                  {secondaryValue}
                </span>
              ) : null}
              <div className={styles.balanceGroup}>
                {balance != null ? (
                  <span
                    className={styles.balance}
                    data-testid={dataTestId?.balance}
                  >
                    {balance}
                  </span>
                ) : null}
                {showMax && maxTooltip != null ? (
                  <Tooltip
                    content={maxTooltip}
                    position={maxTooltipPosition}
                    width={240}
                  >
                    {maxTag}
                  </Tooltip>
                ) : showMax ? (
                  maxTag
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </Field>
    )
  },
)

RichInput.displayName = 'RichInput'
