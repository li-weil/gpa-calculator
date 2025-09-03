import { computed, ref } from 'vue'

const useGPACalculator = () => {
  const totalCredits = ref<number>(0)
  const currentGPA = ref<number>(0)
  const targetGPA = ref<number>(0)
  const completedCredits = ref<number>(0)
  const gpaSystem = ref<'four' | 'five'>('four')

  const maxGPA = computed(() => gpaSystem.value === 'four' ? 4 : 5)

  const requiredGPA = computed(() => {
    if (!totalCredits.value || !completedCredits.value) return 0
    
    const calculatedGPA = (
      (totalCredits.value * targetGPA.value - 
       completedCredits.value * currentGPA.value) /
      (totalCredits.value - completedCredits.value)
    )

    return calculatedGPA
  })

  const isValidGPA = (gpa: number) => {
    return gpa >= 0 && gpa <= maxGPA.value
  }

  return {
    totalCredits,
    currentGPA,
    targetGPA,
    completedCredits,
    requiredGPA,
    gpaSystem,
    maxGPA,
    isValidGPA
  }
}

export default useGPACalculator
