<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="modal-wrapper">
        <!-- Overlay -->
        <div
          class="modal-overlay"
          @click="closeOnOverlayClick && close()"
        ></div>

        <!-- Dialog Content -->
        <div
          role="dialog"
          :aria-labelledby="titleId"
          :aria-describedby="descriptionId"
          class="modal-content"
          :class="contentClass"
        >
          <slot />

          <!-- Close Button -->
          <button
            v-if="showCloseButton"
            type="button"
            class="modal-close-button"
            @click="close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
            <span class="sr-only">Close</span>
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { watch } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  closeOnOverlayClick: {
    type: Boolean,
    default: true
  },
  showCloseButton: {
    type: Boolean,
    default: true
  },
  contentClass: {
    type: String,
    default: ''
  },
  titleId: {
    type: String,
    default: 'modal-title'
  },
  descriptionId: {
    type: String,
    default: 'modal-description'
  }
})

const emit = defineEmits(['update:isOpen', 'close'])

const close = () => {
  emit('update:isOpen', false)
  emit('close')
}

// Handle ESC key
watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
  } else {
    document.removeEventListener('keydown', handleEscape)
    document.body.style.overflow = ''
  }
})

const handleEscape = (e) => {
  if (e.key === 'Escape' && props.isOpen) {
    close()
  }
}
</script>

<style scoped>
.modal-wrapper {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal-content {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 50;
  display: grid;
  width: 100%;
  max-width: var(--container-lg); /* 32rem */
  transform: translate(-50%, -50%);
  gap: 1rem;
  border-radius: var(--radius); /* 10px */
  border: 1px solid var(--border); /* #0000001a */
  background-color: var(--color-background); /* #ffffff */
  padding: 1.5rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease-in-out;
  pointer-events: auto;
}

.modal-close-button {
  position: absolute;
  top: 1rem;
  right: 1rem;
  border-radius: 0.375rem;
  opacity: 0.7;
  transition: all 0.2s ease-in-out;
  outline: none;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-foreground); /* #0f172a */
}

.modal-close-button:hover {
  opacity: 1;
  background-color: var(--color-accent); /* #f1f5f9 */
  transform: scale(1.05);
}

.modal-close-button:focus {
  outline: 2px solid var(--color-primary); /* #1C337F */
  outline-offset: 2px;
}

.modal-close-button:active {
  transform: scale(0.95);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* Transitions */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: all 0.2s ease;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: translate(-50%, -50%) scale(0.95);
  opacity: 0;
}

.modal-enter-to .modal-content,
.modal-leave-from .modal-content {
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
}

/* Responsive */
@media (max-width: 640px) {
  .modal-content {
    width: calc(100% - 2rem);
    padding: 1rem;
  }
}
</style>
