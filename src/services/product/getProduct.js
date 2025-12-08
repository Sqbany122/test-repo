import { useQuery } from '@tanstack/vue-query'

export const getProduct = (id) => {
    return useQuery({
        queryKey: ['product', id],
        queryFn: async () => {
            const data = await fetch(`/test_api/product_${id}.json`)
                .then(res => res.json())
            if (data.status === 'success') {
                return data.product
            } else {
                throw new Error('Failed to fetch product')
            }
        }
    })
}