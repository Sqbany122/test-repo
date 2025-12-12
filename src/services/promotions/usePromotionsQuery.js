import { useQuery } from '@tanstack/vue-query'

export const usePromotionsQuery = () => {
    return useQuery({
        queryKey: ['promotions'],
        queryFn: async () => {
            const data = await fetch('/test_api/promotions.json').then(res => res.json())
            return data.promotions
        }
    })
}