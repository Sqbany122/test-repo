<template>
    <div class="flex flex-col gap-2">
        <span class="text-sm">Wybierz typ karty</span>
        <div class="grid grid-cols-2 gap-2 p-1 bg-muted rounded-lg">
            <UButton :variant="props.selectedVariant === 'eSIM' ? undefined : 'ghost'" class="w-full p-6 px-4"
                @click="selectVariant(esimVariant)" :disabled="!esimVariant">
                <div class="flex items-center gap-2 w-full">
                    <Smartphone class="size-4 shrink-0" />
                    <div class="text-left flex-1">
                        <div class="text-sm">eSIM</div>
                        <div v-if="props.selectedVariant !== 'eSIM'" class="text-xs opacity-70">{{ esimVariant.price }}
                            zł</div>
                    </div>
                </div>
            </UButton>
            <UButton :variant="props.selectedVariant === 'Fizyczna' ? undefined : 'ghost'" class="w-full p-6 px-4"
                @click="selectVariant(physicalVariant)" :disabled="!physicalVariant">
                <div class="flex items-center gap-2 w-full">
                    <CreditCard class="size-4 shrink-0" />
                    <div class="text-left flex-1">
                        <div class="text-sm">Fizyczna</div>
                        <div v-if="props.selectedVariant !== 'Fizyczna'" class="text-xs opacity-70">{{
                            physicalVariant.price }} zł</div>
                    </div>
                </div>
            </UButton>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { CreditCard, Smartphone } from 'lucide-vue-next'

const props = defineProps({
    variants: {
        type: Array,
        required: true
    },
    selectedVariant: {
        type: String,
        required: true
    }
})

const router = useRouter()

const esimVariant = computed(() => props.variants?.find(v => v.type === 'eSIM'))
const physicalVariant = computed(() => props.variants?.find(v => v.type === 'Fizyczna'))

const selectVariant = (variant) => {
    if (variant && variant.type !== props.selectedVariant) {
        router.push({ name: 'product', params: { id: variant.id } })
    }
}
</script>
