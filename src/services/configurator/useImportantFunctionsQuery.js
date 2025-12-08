import { useQuery } from '@tanstack/vue-query'

export const useImportantFunctionsQuery = () => {
    return useQuery({
        queryKey: ['importantFunctions'],
        queryFn: async () => {
            const data = await fetch('/test_api/importantFunctions.json').then(res => res.json())
            return data.importantFunctions
        }
    })
}