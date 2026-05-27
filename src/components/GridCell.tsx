import { memo } from 'react'

interface GridCellProps {
  char: string
  isCursor: boolean
  isComposing: boolean
  onClick: () => void
}

const GridCell = memo(function GridCell({
  char,
  isCursor,
  isComposing,
  onClick,
}: GridCellProps) {
  let className = 'grid-cell'
  if (isCursor) className += ' grid-cell--cursor'
  if (isComposing) className += ' grid-cell--composing'
  if (char && char !== ' ') className += ' grid-cell--filled'

  return (
    <div className={className} onClick={onClick}>
      {char || ''}
    </div>
  )
})

export default GridCell
