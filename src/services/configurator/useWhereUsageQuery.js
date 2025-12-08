import { useQuery } from '@tanstack/vue-query'

export const useWhereUsageQuery = () => {
    return useQuery({
        queryKey: ['whereUsage'],
        queryFn: async () => {
            const data = await fetch('/test_api/whereUsage.json').then(res => res.json())
            return data.whereUsage
        }
    })
}