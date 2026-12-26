/**
 * Bibliothèque de composants d'ANBS' Créart — P2-B18.
 *
 * Hiérarchie : tokens (CSS) → primitives → composants → patterns.
 * Toute page future s'assemble à partir de ces exports ; aucune valeur
 * visuelle ne doit être réécrite dans une page.
 */

export { cn, type ClassValue } from './cn'

/* Primitives */
export { Container, type ContainerProps, type ContainerSize } from './primitives/Container'
export {
  Stack,
  type StackProps,
  type StackGap,
  type StackDirection,
  type StackAlign,
  type StackJustify,
} from './primitives/Stack'
export {
  Grid,
  type GridProps,
  type GridColumns,
  type GridGap,
  type GridMinItemWidth,
} from './primitives/Grid'
export {
  Text,
  type TextProps,
  type TextTone,
  type TextSize,
  type TextWeight,
} from './primitives/Text'
export {
  Heading,
  type HeadingProps,
  type HeadingLevel,
  type HeadingSize,
  type HeadingTone,
  type HeadingFont,
} from './primitives/Heading'
export { Button, type ButtonProps } from './primitives/Button'
export {
  buttonStyles,
  type ButtonStyleOptions,
  type ButtonVariant,
  type ButtonSize,
} from './primitives/button.styles'
export { Icon, type IconProps, type IconName, type IconSize } from './primitives/Icon'
export {
  Divider,
  type DividerProps,
  type DividerOrientation,
  type DividerTone,
} from './primitives/Divider'

/* Composants */
export { Field, type FieldProps } from './components/Field'
export {
  Select,
  type SelectProps,
  type SelectOption,
} from './components/Select'
export { Textarea, type TextareaProps } from './components/Textarea'
export {
  Card,
  type CardProps,
  type CardVariant,
} from './components/Card'
export {
  Badge,
  type BadgeProps,
  type BadgeVariant,
  type BadgeSize,
} from './components/Badge'
export { Alert, type AlertProps, type AlertVariant } from './components/Alert'
export { Modal, type ModalProps, type ModalSize } from './components/Modal'
export { ToastProvider, type ToastProviderProps } from './components/Toast'
export {
  useToast,
  type ToastContextValue,
  type ToastInput,
  type ToastVariant,
} from './components/toast.context'
