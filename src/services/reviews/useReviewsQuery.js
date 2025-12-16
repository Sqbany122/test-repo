import { useQuery } from '@tanstack/vue-query'

export const useReviewsQuery = () => {
    return useQuery({
        queryKey: ['reviews'],
        queryFn: async () => {
            const data = await fetch('/test_api/reviews.json').then(res => res.json())
            return data
        }
    })
}