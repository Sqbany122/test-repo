import { useQuery } from '@tanstack/vue-query'
import { unref } from 'vue'

export const usePhoneCompatibilityQuery = (phoneModel, options = {}) => {
    return useQuery({
        queryKey: ['phoneCompatibility', phoneModel],
        queryFn: async () => {
            const model = unref(phoneModel)
            const data = await fetch('/test_api/phoneCompatibility.json').then(res => res.json())
            return data.phoneCompatibility.find(item => item.name.toLowerCase() === model.toLowerCase()) || null
        },
        ...options
    })
}