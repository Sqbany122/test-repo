<template>
    <UButton variant="ghost" size="md" @click.stop="goBack">
        <ArrowLeft class="size-4 mr-2" />
        {{ $t('product.goBackButton') }}
    </UButton>
</template>

<script setup>
import { defineProps } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'

const router = useRouter()

const props = defineProps({
    text: {
        type: String,
        required: false,
        default: 'Wróć do sklepu'
    },
    route: {
        type: String,
        required: false,
        default: '/'
    }
})

const goBack = () => {
    router.push(props.route)
}
</script>