<template>
  <div class="space-y-2">
    <div class="flex items-center justify-between mb-3">
      <h4 class="text-primary text-[18px]">
        {{ title }}
        <span v-if="filterType.type === 'search'">({{ searchOptions.length > 0 ? searchOptions.length : 0 }})</span>
      </h4>
      <Info class="size-4 cursor-pointer" v-show="showInfo" />
    </div>

    <!-- Search Bar (only when search is enabled) -->
    <div v-if="filterType.type === 'search'" class="mb-3 relative">
      <UInput v-model="searchQuery" :placeholder="search?.placeholder || 'Szukaj...'"
        class="w-full rounded-xl bg-muted border-none" variant="outline" color="primary">
        <template #leading>
          <Search class="size-4 text-muted-foreground" />
        </template>
      </UInput>
    </div>

    <!-- Scrollable SearchOptions Container (only when search is enabled AND user is typing) -->
    <ScrollArea v-if="filterType.type === 'search' && searchQuery.trim()">
      <div class="space-y-2">
        <UCheckbox v-for="option in filteredSearchOptions" :key="option.value" :label="option.label"
          :checked="isChecked(option.value)" :checkbox-id="`${title}-${option.value}`"
          @update:modelValue="toggleOption(option.value)"
          :ui="{ base: '!ring-[black]', label: 'text-black font-normal' }" />
      </div>
    </ScrollArea>

    <!-- Date Picker (when filterType is datepicker) -->
    <div v-if="filterType.type === 'datepicker'" class="flex flex-col gap-2">
      <span class="text-xs text-muted-foreground">Wybierz datę podróży</span>
      <UPopover>
        <UButton variant="outline" color="primary" class="w-full gap-2 justify-start !ring-1">
          <template v-if="dateRange.start">
            <template v-if="dateRange.end">
              {{ dateFormatter.format(dateRange.start.toDate(getLocalTimeZone())) }} - {{
                dateFormatter.format(dateRange.end.toDate(getLocalTimeZone())) }}
            </template>
            <template v-else>
              {{ dateFormatter.format(dateRange.start.toDate(getLocalTimeZone())) }}
            </template>
          </template>
          <template v-else>
            Wybierz daty
          </template>
          <template #leading>
            <Calendar class="size-4" />
          </template>
        </UButton>

        <template #content>
          <UCalendar v-model="dateRange" class="p-2 w-full max-w-md" :number-of-months="2" range :year-controls="false"
            :fixed-weeks="true" :min-value="minDate" />
        </template>
      </UPopover>

      <div v-if="dateRange.start && dateRange.end"
        class="flex flex-col gap-1 justify-between w-full bg-muted/50 border rounded-md px-4 py-3">
        <span class="text-xs">Długość: {{ calculateDaysBetween }} dni</span>
        <span class="text-xs text-muted-foreground">Rekomendujemy: {{ recommendedDuration?.value }} dni</span>
      </div>

      <UButton v-if="dateRange.start && dateRange.end" variant="ghost" class="w-full" @click="clearDates" size="sm">
        Wyczyść daty
      </UButton>
      <USeparator class="mt-2 mb-2" label="lub wybierz szybko" :ui="{
        label: 'text-xs text-muted-foreground'
      }" />
    </div>

    <!-- Regular Options (when search is NOT enabled OR search is empty) -->
    <div v-if="!searchQuery.trim()" class="space-y-2">
      <UCheckbox v-for="option in options" :key="option.value" :label="option.label" :checked="isChecked(option.value)"
        :checkbox-id="`${title}-${option.value}`" @update:modelValue="toggleOption(option.value)"
        :ui="{ base: '!ring-[black]', label: 'text-black font-normal' }" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { Calendar, Info, Search, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { DateFormatter, getLocalTimeZone, today } from '@internationalized/date'
import ScrollArea from '@/components/layout/ScrollArea.vue'
import CheckboxOption from './CheckboxOption.vue'
import { storeToRefs } from 'pinia'
import { useProductsFiltersStore } from '@/stores/productsFilters'

const productsFiltersStore = useProductsFiltersStore()
const { filters } = storeToRefs(productsFiltersStore)

const durationOptions = [
  { value: 7, id: 1 },
  { value: 14, id: 2 },
  { value: 21, id: 3 },
  { value: 30, id: 4 },
  { value: 60, id: 5 },
  { value: 90, id: 6 },
]

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  options: {
    type: Array,
    required: true,
  },
  selectedFilters: {
    type: Array,
    default: () => []
  },
  showInfo: {
    type: Boolean,
    default: false
  },
  filterType: {
    type: Object,
    default: () => ({
      type: 'checkbox',
      placeholder: ''
    })
  },
  searchOptions: {
    type: Array,
    default: () => []
  },
  filterKey: {
    type: String,
    required: false
  }
})

const emit = defineEmits(['update:selectedFilters', 'update:dateRange', 'info-click'])

const searchQuery = ref('')

// Date picker state and formatter
const dateRange = ref({
  start: null,
  end: null
})

const dateFormatter = new DateFormatter('pl-PL', {
  day: 'numeric',
  month: 'short'
})

// Set minimum date to today (disable past dates)
const minDate = today(getLocalTimeZone())

// Filtered search options based on search query
const filteredSearchOptions = computed(() => {
  if (!searchQuery.value.trim()) {
    return props.searchOptions
  }

  const query = searchQuery.value.toLowerCase().trim()
  return props.searchOptions.filter(option =>
    option.label.toLowerCase().includes(query)
  )
})

// Calculate days between selected dates
const calculateDaysBetween = computed(() => {
  if (dateRange.value.start && dateRange.value.end) {
    const startDate = dateRange.value.start.toDate(getLocalTimeZone())
    const endDate = dateRange.value.end.toDate(getLocalTimeZone())
    const daysDiff = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))
    return daysDiff
  }
  return 0
})

const isChecked = (value) => {
  return props.selectedFilters.includes(value)
}

const toggleOption = (value) => {
  const newValue = [...props.selectedFilters]
  const index = newValue.indexOf(value)

  if (index > -1) {
    newValue.splice(index, 1)
  } else {
    newValue.push(value)
  }

  // Save to Pinia store if filterKey is provided
  if (props.filterKey) {
    productsFiltersStore.setFilters({ [props.filterKey]: newValue })
  }

  emit('update:selectedFilters', newValue)
}

// Date picker functions
const clearDates = () => {
  dateRange.value = {
    start: null,
    end: null
  }
  productsFiltersStore.setFilters({ duration: [] })
  emit('update:dateRange', dateRange.value)
}

const recommendedDuration = computed(() => {
  if (calculateDaysBetween.value === 0) return null
  return durationOptions.find(option => option.value >= calculateDaysBetween.value)
})

// Watch for recommended duration changes and update Pinia store
watch(recommendedDuration, (newDuration) => {
  if (newDuration && dateRange.value.start && dateRange.value.end) {
    productsFiltersStore.setFilters({ duration: [newDuration.id] })
  }
}, { immediate: true })

// Get recommended duration label from Pinia store
const recommendedDurationLabel = computed(() => {
  if (filters.value.duration.length > 0) {
    const selectedDurationId = filters.value.duration[0]
    const durationOption = durationOptions.find(option => option.id === selectedDurationId)
    return durationOption?.label || ''
  }
  return ''
})

// Watch for date range changes and emit them
computed(() => {
  if (dateRange.value.start || dateRange.value.end) {
    emit('update:dateRange', dateRange.value)
  }
  return dateRange.value
})
</script>
