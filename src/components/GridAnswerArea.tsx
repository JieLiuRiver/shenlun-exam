import { useState, useRef } from 'react'
import GridCell from './GridCell'
import './GridCell.css'
import './GridAnswerArea.css'

const CELL_SIZE = 32

const CN_NUM = ['一', '二', '三', '四', '五']

interface GridAnswerAreaProps {
  questionNumber: number
  title: string
  rows?: number
  cols?: number
}

function GridAnswerArea({
  questionNumber,
  title,
  rows = 20,
  cols = 25,
}: GridAnswerAreaProps) {
  const totalCells = cols * rows

  const [text, setText] = useState('')
  const [cursorPos, setCursorPos] = useState(0)
  const [isComposing, setIsComposing] = useState(false)
  const [compStart, setCompStart] = useState(-1)
  const [compEnd, setCompEnd] = useState(-1)

  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const gridWrapperRef = useRef<HTMLDivElement>(null)
  const isComposingRef = useRef(false)

  const chars = [...text]
  const nonSpaceCount = chars.filter((c) => c.trim() !== '').length

  const cleanWhitespace = (ta: HTMLTextAreaElement) => {
    const raw = ta.value
    const cleaned = raw.replace(/\s/g, '')
    if (cleaned !== raw) {
      const cursorBefore = ta.selectionStart
      const removedBeforeCursor = raw
        .slice(0, cursorBefore)
        .replace(/\s/g, '').length
      ta.value = cleaned
      ta.setSelectionRange(removedBeforeCursor, removedBeforeCursor)
    }
  }

  const syncState = (ta: HTMLTextAreaElement) => {
    // 不在 IME 组合中输入时，清除输入法自动插入的空白字符（如数字前后的空格）
    if (!isComposingRef.current) {
      cleanWhitespace(ta)
    }
    setText(ta.value)
    setCursorPos(ta.selectionStart)
    if (isComposingRef.current) {
      setCompStart(ta.selectionStart)
      setCompEnd(ta.selectionEnd)
    }
  }

  const handleInput = () => {
    const ta = textareaRef.current
    if (!ta) return
    syncState(ta)
  }

  const handleKeyUp = () => {
    const ta = textareaRef.current
    if (!ta) return
    setCursorPos(ta.selectionStart)
  }

  const handleCompositionStart = () => {
    isComposingRef.current = true
    setIsComposing(true)
    const ta = textareaRef.current
    if (ta) {
      setCompStart(ta.selectionStart)
      setCompEnd(ta.selectionEnd)
    }
  }

  const handleCompositionUpdate = () => {
    const ta = textareaRef.current
    if (!ta) return
    setCompStart(ta.selectionStart)
    setCompEnd(ta.selectionEnd)
  }

  const handleCompositionEnd = () => {
    isComposingRef.current = false
    setIsComposing(false)
    setCompStart(-1)
    setCompEnd(-1)

    const ta = textareaRef.current
    if (ta) {
      // 组合结束后清除 IME 自动插入的空白字符
      cleanWhitespace(ta)
      setText(ta.value)
      setCursorPos(ta.selectionStart)
    }
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const col = Math.max(0, Math.min(cols - 1, Math.floor(x / CELL_SIZE)))
    const row = Math.max(0, Math.min(rows - 1, Math.floor(y / CELL_SIZE)))
    const pos = Math.min(row * cols + col, text.length)

    const ta = textareaRef.current
    if (ta) {
      ta.setSelectionRange(pos, pos)
      ta.focus()
      setCursorPos(pos)
    }
  }

  const wordMarkers = []
  for (let wc = 100; wc <= totalCells; wc += 100) {
    const markerRow = Math.floor((wc - 1) / cols)
    wordMarkers.push(
      <div
        key={wc}
        className="word-marker"
        style={{ top: markerRow * CELL_SIZE }}
      >
        {wc}字
      </div>,
    )
  }

  return (
    <div className="answer-area">
      <div className="answer-header">
        <span className="answer-title">
          第 {CN_NUM[questionNumber - 1]} 题
        </span>
        <span className="answer-topic">{title}</span>
        <span className="answer-instruction">
          请在方格内作答，每格一字，标点符号单独占格。
        </span>
        <span className="word-count">
          已输入 <strong>{nonSpaceCount}</strong> 字 / 共 {totalCells} 格
        </span>
      </div>

      <div className="grid-outer">
        <div className="grid-scroll">
          <div className="grid-wrapper" ref={gridWrapperRef}>
            <div
              className="grid-container"
              style={{
                gridTemplateColumns: `repeat(${cols}, ${CELL_SIZE}px)`,
                gridTemplateRows: `repeat(${rows}, ${CELL_SIZE}px)`,
              }}
            >
              {Array.from({ length: totalCells }, (_, i) => {
                const char = chars[i] || ''
                const isCursor = i === cursorPos && cursorPos <= chars.length
                const isCompCell =
                  isComposing && i >= compStart && i < compEnd

                return (
                  <GridCell
                    key={i}
                    char={char}
                    isCursor={isCursor}
                    isComposing={isCompCell}
                    onClick={() => {}}
                  />
                )
              })}
            </div>

            <div className="word-markers">{wordMarkers}</div>

            <textarea
              ref={textareaRef}
              className="hidden-textarea"
              onInput={handleInput}
              onKeyUp={handleKeyUp}
              onMouseDown={handleMouseDown}
              onCompositionStart={handleCompositionStart}
              onCompositionUpdate={handleCompositionUpdate}
              onCompositionEnd={handleCompositionEnd}
              maxLength={totalCells}
              defaultValue=""
              spellCheck={false}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default GridAnswerArea
