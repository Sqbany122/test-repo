<template>
    <Teleport to="body">
        <USlideover side="right" v-model:open="isSlideoverOpen" @close="close">
            <template #header>
                <div class="flex flex-col w-full gap-6">
                    <div class="flex flex-row items-center justify-between">
                        <div class="flex flex-row items-center">
                            <CircleCheck class="size-5 text-green-600 mr-2" />
                            <h2 class="text-foreground font-semibold">Dodano do koszyka</h2>
                        </div>
                        <button type="button" @click="close">
                            <X class="size-4 text-primary" />
                        </button>
                    </div>
                </div>
            </template>
            <template #body>
                <div class="flex flex-col gap-4">
                    <div class="flex-1 py-2 overflow-y-auto">
                        <div class="space-y-6">
                            <RecentlyAddedItemDrawer />
                            <div data-orientation="horizontal" role="none" data-slot="separator-root"
                                class="bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px">
                            </div>
                            <div>
                                <div class="flex items-center justify-between mb-4">
                                    <h4 class="text-primary">
                                        Twój koszyk ({{ cartCount }})
                                    </h4>
                                    <span class="text-primary">{{ cartTotal }} zł</span>
                                </div>
                                <div class="space-y-3">
                                    <DrawerCartItem />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
            <template #footer>
                <div class="flex flex-col w-full gap-4">
                    <div class="flex flex-row items-center justify-between">
                        <span>Suma:</span>
                        <span class="text-2xl">{{ cartTotal }} zł</span>
                    </div>
                    <router-link to="/cart">
                        <UButton class="w-full gap-4" size="xl">
                            <span class="text-sm font-semibold">Przejdź do koszyka</span>
                            <ArrowRight class="size-4" />
                        </UButton>
                    </router-link>
                    <UButton class="w-full gap-4" size="xl" variant="outline" @click="close">
                        <span class="text-sm font-semibold">Kontynuuj zakupy</span>
                    </UButton>
                </div>
            </template>
        </USlideover>
    </Teleport>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { CircleCheck } from 'lucide-vue-next'
import RecentlyAddedItemDrawer from '@/components/cart/DrawerRecentlyAddedItem.vue'
import DrawerCartItem from '@/components/cart/DrawerCartItem.vue'
import { useCartStore } from '@/stores/cart'
import { X, ArrowRight } from 'lucide-vue-next'

const cartStore = useCartStore()

const cartCount = computed(() => cartStore.cartCount)
const cartTotal = computed(() => cartStore.cartTotal)

const props = defineProps({
    isOpen: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['close'])

// Local state for v-model
const isSlideoverOpen = ref(false)

// Watch prop changes and update local state
watch(() => props.isOpen, (newVal) => {
    isSlideoverOpen.value = newVal
})

// Watch local state changes and emit close when it becomes false
watch(isSlideoverOpen, (newVal) => {
    if (!newVal) {
        close()
    }
})

const close = () => {
    emit('close')
}
</script>