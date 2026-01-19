import { useQuery } from '@tanstack/vue-query'

export const useInsurancePoliciesQuery = () => {
    return useQuery({
        queryKey: ['insurancePolicies'],
        queryFn: async () => {
            const data = await fetch('/test_api/account/insurance_policies.json').then(res => res.json())
            return data.items
        }
    })
}