import { useQuery } from '@tanstack/vue-query'

export const useCountriesQuery = () => {
    return useQuery({
        queryKey: ['countries'],
        queryFn: async () => {
            const data = await fetch('/test_api/countries.json').then(res => res.json())
            return data.countries
        }
    })
}