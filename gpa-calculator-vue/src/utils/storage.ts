interface GPAData {
  completedCredits: number
  currentGPA: number
  totalCredits: number
  targetGPA: number
  gpaSystem: 'four' | 'five'
}

const STORAGE_KEY = 'gpa-calculator-data'

export const saveData = (data: GPAData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export const loadData = (): GPAData | null => {
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : null
}
