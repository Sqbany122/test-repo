import { useQuery } from '@tanstack/vue-query'

export const useOrderQuery = () => {
    return useQuery({
        queryKey: ['order'],
        queryFn: async () => {
            const data = await fetch('/test_api/order.json').then(res => res.json())
            if (data.status === 'success') {
                return data.order
            } else {
                throw new Error('Failed to fetch order')
            }
        }
    })
}