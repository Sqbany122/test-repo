import { useQuery } from '@tanstack/vue-query'
import { computed, unref } from 'vue'

export const useOrderQuery = (id) => {
    return useQuery({
        queryKey: ['order', id],
        queryFn: async () => {
            const data = await fetch('/test_api/account/order.json').then(res => res.json())
            return data.order
        },
        enabled: computed(() => !!unref(id))
    })
}