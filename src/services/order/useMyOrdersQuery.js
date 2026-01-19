import { useQuery } from '@tanstack/vue-query'

export const useMyOrdersQuery = () => {
    return useQuery({
        queryKey: ['my-orders'],
        queryFn: async () => {
            const data = await fetch('/test_api/account/my_orders.json').then(res => res.json())
            return data.orders
        }
    })
}