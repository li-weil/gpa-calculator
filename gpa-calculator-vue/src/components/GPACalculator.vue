<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" md="6">
        <v-card class="pa-4">
          <v-card-title class="text-center text-h4 mb-4">
            GPA Calculator
          </v-card-title>

          <v-form @submit.prevent>
            <v-select
              v-model="gpaSystem"
              label="绩点制度"
              :items="[
                { title: '四分制', value: 'four' },
                { title: '五分制', value: 'five' }
              ]"
              class="mb-4"
            />

            <v-text-field
              v-model="completedCredits"
              label="已修课程总学分"
              type="number"
              min="0"
              :rules="[rules.required, rules.nonNegative]"
            />

            <v-text-field
              v-model="currentGPA"
              label="当前平均绩点"
              type="number"
              min="0"
              :max="maxGPA"
              step="0.01"
              :rules="[rules.required, rules.gpaRange]"
            />

            <v-text-field
              v-model="totalCredits"
              label="毕业所需总学分"
              type="number"
              min="0"
              :rules="[rules.required, rules.nonNegative, rules.totalCredits]"
            />

            <v-text-field
              v-model="targetGPA"
              label="预期平均绩点"
              type="number"
              min="0"
              :max="maxGPA"
              step="0.01"
              :rules="[rules.required, rules.gpaRange]"
            />

            <v-card
              class="mt-4 pa-4"
              :color="resultCardColor"
              :variant="requiredGPA > 4 ? 'outlined' : 'elevated'"
            >
              <v-card-title class="text-center">计算结果</v-card-title>
              <v-card-text class="text-center text-h5">
                {{ resultText }}
              </v-card-text>
            </v-card>

            <v-btn
              class="mt-4"
              block
              color="error"
              variant="outlined"
              @click="resetForm"
            >
              重置
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import useGPACalculator from '@/composables/useGPACalculator'
import { loadData, saveData } from '@/utils/storage'

const {
  totalCredits,
  currentGPA,
  targetGPA,
  completedCredits,
  requiredGPA,
  gpaSystem,
  maxGPA,
  isValidGPA
} = useGPACalculator()

// 加载保存的数据
onMounted(() => {
  const savedData = loadData()
  if (savedData) {
    totalCredits.value = savedData.totalCredits
    currentGPA.value = savedData.currentGPA
    targetGPA.value = savedData.targetGPA
    completedCredits.value = savedData.completedCredits
    gpaSystem.value = savedData.gpaSystem
  }
})

// 监听变化并保存数据
watch(
  [totalCredits, currentGPA, targetGPA, completedCredits, gpaSystem],
  () => {
    if (totalCredits.value && currentGPA.value && targetGPA.value && completedCredits.value) {
      saveData({
        totalCredits: totalCredits.value,
        currentGPA: currentGPA.value,
        targetGPA: targetGPA.value,
        completedCredits: completedCredits.value,
        gpaSystem: gpaSystem.value
      })
    }
  }
)

const rules = {
  required: (value: string) => !!value || '此字段为必填项',
  nonNegative: (value: number) => value >= 0 || '数值不能为负数',
  gpaRange: (value: number) => 
    isValidGPA(value) || `GPA必须在0到${maxGPA.value}之间`,
  totalCredits: (value: number) => 
    value >= Number(completedCredits.value) || '总学分必须大于已修学分'
}

const resultCardColor = computed(() => {
  if (!requiredGPA.value) return 'grey-lighten-3'
  return requiredGPA.value > maxGPA.value ? 'error' : 'success'
})

const remainingCredits = computed(() => {
  return totalCredits.value - completedCredits.value
})

const resultText = computed(() => {
  if (!requiredGPA.value) return '请输入所有必要信息'
  if (requiredGPA.value > maxGPA.value) 
    return `无法达到目标GPA（所需绩点超过${maxGPA.value}.0）`
  return `剩余 ${remainingCredits.value} 学分需要达到 ${requiredGPA.value.toFixed(2)} 的平均绩点`
})

const resetForm = () => {
  totalCredits.value = 0
  currentGPA.value = 0
  targetGPA.value = 0
  completedCredits.value = 0
  gpaSystem.value = 'four'
  localStorage.removeItem('gpa-calculator-data')
}
</script>
