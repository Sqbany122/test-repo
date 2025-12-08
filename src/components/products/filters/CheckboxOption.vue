<template>
  <div class="flex items-center space-x-2">
    <button
      type="button"
      role="checkbox"
      :aria-checked="checked"
      :data-state="checked ? 'checked' : 'unchecked'"
      value="on"
      data-slot="checkbox"
      class="peer bg-input-background dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground 
      dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 
      aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 
      rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50"
      :id="checkboxId"
      @click="$emit('toggle')"
    >
      <svg
        v-if="checked"
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-3.5"
      >
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </button>
    <label
      data-slot="label"
      class="flex items-center gap-2 font-medium select-none group-data-[disabled=true]:pointer-events-none 
      group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 cursor-pointer text-sm text-black"
      :for="checkboxId"
    >
      {{ option.label }}
    </label>
  </div>
</template>

<script setup>
const props = defineProps({
  option: {
    type: Object,
    required: true
  },
  checked: {
    type: Boolean,
    default: false
  },
  checkboxId: {
    type: String,
    required: true
  }
})

defineEmits(['toggle'])
</script>

