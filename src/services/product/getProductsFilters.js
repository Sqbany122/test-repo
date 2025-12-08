import { useQuery } from '@tanstack/vue-query'

export const getProductsFilters = () => {
    return useQuery({
        queryKey: ['productsFilters'],
        queryFn: async () => {
            const data = await fetch('/test_api/productFilters.json').then(res => res.json())
            // Convert object to array format
            return Object.entries(data).map(([key, filter]) => ({
                key,
                ...filter
            }))
        }
    })
}