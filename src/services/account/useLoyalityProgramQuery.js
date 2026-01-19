import { useQuery } from '@tanstack/vue-query'

export const useLoyalityProgramQuery = () => {
    return useQuery({
        queryKey: ['loyalityProgram'],
        queryFn: async () => {
            const data = await fetch('/test_api/account/loyality_program.json').then(res => res.json())
            return data.items
        }
    })
}