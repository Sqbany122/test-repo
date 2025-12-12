<template>
    <div class="space-y-6">
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
                <Quote class="size-6 text-primary" />
                <div>
                    <h3>Opinie klientów</h3>
                    <div class="flex items-center gap-2 mt-1">
                        <div class="flex items-center gap-1">
                            <Star v-for="i in 5" :key="i" class="size-4 fill-yellow-400 text-yellow-400" />
                        </div>
                        <span class="text-sm text-muted-foreground">4.9/5 • 2,015 opinii</span>
                    </div>
                </div>
            </div>
            <UButton size="md" variant="outline" class="rounded-md" @click="navigateToReviews">
                Zobacz wszystkie
                <ArrowRight class="size-4 ml-2" />
            </UButton>
        </div>
        <div class="grid md:grid-cols-3 gap-4">
            <ReviewSmallBox v-for="review in reviews" :key="review.id" :review="review" :productName="productName" />
        </div>
        <UCard class="p-6 bg-muted/50">
            <div class="grid grid-cols-3 gap-4 text-center">
                <div>
                    <div class="flex items-center justify-center gap-1 mb-1">
                        <Star class="size-5 text-yellow-400 fill-yellow-400" />
                        <span class="text-2xl">4.9</span>
                    </div>
                    <p class="text-sm text-muted-foreground">Średnia ocena</p>
                </div>
                <div>
                    <div class="text-2xl mb-1">98%</div>
                    <p class="text-sm text-muted-foreground">Zweryfikowane zakupy</p>
                </div>
                <div>
                    <div class="text-2xl mb-1">96%</div>
                    <p class="text-sm text-muted-foreground">Polecają nas</p>
                </div>
            </div>
        </UCard>
    </div>
</template>

<script setup>
import { useGetReviewsQuery } from '@/services/product/useGetReviewsQuery'
import { Star, Quote, ArrowRight } from 'lucide-vue-next'
import ReviewSmallBox from '@/components/reviews/ReviewSmallBox.vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const props = defineProps({
    productId: {
        type: String,
        required: true
    },
    productName: {
        type: String,
        required: true
    }
})

const { data: reviews, isLoading: isReviewsLoading, error: reviewsError } = useGetReviewsQuery(props.productId)

const navigateToReviews = () => {
    router.push(`/reviews`)
}
</script>