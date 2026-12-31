import React, { useContext } from 'react'
import { GlobalContext } from '../contexts'
import { useListBox } from '../hooks'
import type { ClassNames } from '../sharedTypes'
import type { OptionProps } from './Option'

type ListBoxRendererProps = React.ComponentPropsWithRef<'div'> & {
  children: React.ReactNode
  classNames: ClassNames
}

export type ListBoxRenderer = (props: ListBoxRendererProps) => React.JSX.Element

const DefaultListBox: ListBoxRenderer = ({ children, classNames, ...listBoxProps }) => {
  return (
    <div className={classNames.listBox} {...listBoxProps}>
      {children}
    </div>
  )
}

export type ListBoxProps = {
  children: React.ReactElement<OptionProps>[]
  render?: ListBoxRenderer
}

export function ListBox({
  children,
  render = DefaultListBox,
}: ListBoxProps): React.JSX.Element | null {
  const { classNames, managerRef } = useContext(GlobalContext)
  const listBoxProps = useListBox()

  if (!managerRef.current.state.isExpanded || React.Children.count(children) === 0) return null

  return render({ children, classNames, ...listBoxProps })
}
