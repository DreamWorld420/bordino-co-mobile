import {useCallback} from 'react'

export type SudokuGrid = number[][]
export type CellPosition = {row: number; col: number}

function getRandomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

function createRange(count: number): number[] {
  return Array.from({length: count}, (_, i) => i)
}

export function useSudokuGenerator() {
  /**
   * Generates a fully solved 9x9 sudoku board
   */
  const generateSolvedBoard = useCallback((): SudokuGrid => {
    while (true) {
      try {
        const board: SudokuGrid = createRange(9).map(() => createRange(9))

        const rowAvailable = createRange(9).map(
          () => new Set([1, 2, 3, 4, 5, 6, 7, 8, 9])
        )
        const colAvailable = createRange(9).map(
          () => new Set([1, 2, 3, 4, 5, 6, 7, 8, 9])
        )
        const boxAvailable = createRange(9).map(
          () => new Set([1, 2, 3, 4, 5, 6, 7, 8, 9])
        )

        createRange(9).forEach(row => {
          createRange(9).forEach(col => {
            const boxIndex = Math.floor(row / 3) * 3 + Math.floor(col / 3)

            const possibleValues = [...rowAvailable[row]].filter(
              v => colAvailable[col].has(v) && boxAvailable[boxIndex].has(v)
            )

            const chosenValue = getRandomItem(possibleValues)

            if (!chosenValue) throw new Error('Dead end during generation')

            board[row][col] = chosenValue
            rowAvailable[row].delete(chosenValue)
            colAvailable[col].delete(chosenValue)
            boxAvailable[boxIndex].delete(chosenValue)
          })
        })

        return board
      } catch {
        continue // retry generation if we hit a dead end
      }
    }
  }, [])

  /**
   * Checks whether cell (row,col) could legally contain the value
   * located at linear index "targetCellIndex"
   */
  const canCellContainValue = useCallback(
    (board: SudokuGrid, row: number, col: number, targetCellIndex: number) => {
      const targetRow = Math.floor(targetCellIndex / 9)
      const targetCol = targetCellIndex % 9
      const value = board[targetRow][targetCol]

      if (board[row][col] === value) return true
      if (board[row][col] > 0) return false

      for (const i of createRange(9)) {
        const rowPeer = {row: i, col}
        const colPeer = {row, col: i}
        const boxPeer = {
          row: Math.floor(row / 3) * 3 + Math.floor(i / 3),
          col: Math.floor(col / 3) * 3 + (i % 3),
        }

        if (
          !(rowPeer.row === targetRow && rowPeer.col === targetCol) &&
          board[rowPeer.row][rowPeer.col] === value
        )
          return false

        if (
          !(colPeer.row === targetRow && colPeer.col === targetCol) &&
          board[colPeer.row][colPeer.col] === value
        )
          return false

        if (
          !(boxPeer.row === targetRow && boxPeer.col === targetCol) &&
          board[boxPeer.row][boxPeer.col] === value
        )
          return false
      }

      return true
    },
    []
  )

  /**
   * Determines whether two cells are peers (same row, column, or box)
   */
  const areCellsPeers = useCallback(
    (a?: CellPosition, b?: CellPosition): boolean => {
      if (!a || !b) return false

      const boxA = Math.floor(a.row / 3) * 3 + Math.floor(a.col / 3)
      const boxB = Math.floor(b.row / 3) * 3 + Math.floor(b.col / 3)

      return a.row === b.row || a.col === b.col || boxA === boxB
    },
    []
  )

  /**
   * Removes numbers from a solved board while keeping it logically deducible
   */
  const removeCellsForPuzzle = useCallback(
    (solvedBoard: SudokuGrid, minClues: number = 0) => {
      const puzzle: SudokuGrid = JSON.parse(JSON.stringify(solvedBoard))

      const allCellIndexes = new Set(createRange(81))
      const remainingIndexes = new Set(allCellIndexes)

      while (remainingIndexes.size && allCellIndexes.size > minClues) {
        const cellIndex = getRandomItem([...allCellIndexes])
        const row = Math.floor(cellIndex / 9)
        const col = cellIndex % 9

        remainingIndexes.delete(cellIndex)

        let rowHasAlternative = false
        let colHasAlternative = false
        let boxHasAlternative = false

        createRange(9).forEach(i => {
          const rowPeer = {row: i, col}
          const colPeer = {row, col: i}
          const boxPeer = {
            row: Math.floor(row / 3) * 3 + Math.floor(i / 3),
            col: Math.floor(col / 3) * 3 + (i % 3),
          }

          if (rowPeer.row !== row) {
            rowHasAlternative = canCellContainValue(
              puzzle,
              rowPeer.row,
              rowPeer.col,
              cellIndex
            )
          }
          if (colPeer.col !== col) {
            colHasAlternative = canCellContainValue(
              puzzle,
              colPeer.row,
              colPeer.col,
              cellIndex
            )
          }
          if (boxPeer.row !== row && boxPeer.col !== col) {
            boxHasAlternative = canCellContainValue(
              puzzle,
              boxPeer.row,
              boxPeer.col,
              cellIndex
            )
          }
        })

        if (rowHasAlternative && colHasAlternative && boxHasAlternative) {
          continue // cannot remove safely
        }

        puzzle[row][col] = 0 // remove value
        allCellIndexes.delete(cellIndex)
      }

      return {puzzle, remainingClues: allCellIndexes.size}
    },
    [canCellContainValue]
  )

  return {
    generateSolvedBoard,
    removeCellsForPuzzle,
    areCellsPeers,
  }
}
