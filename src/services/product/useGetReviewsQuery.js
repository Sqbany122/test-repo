import { useQuery } from '@tanstack/vue-query'

export const useGetReviewsQuery = (productId) => {
    return useQuery({
        queryKey: ['reviews', productId],
        queryFn: async () => {
            const response = await fetch(`/test_api/product_${productId}_reviews.json`)
            const data = await response.json()
            return data.reviews
        }
    })
}