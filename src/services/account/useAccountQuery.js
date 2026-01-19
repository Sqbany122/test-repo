import { useQuery } from '@tanstack/vue-query'

export const usePersonalDataQuery = () => {
    return useQuery({
        queryKey: ['personalData'],
        queryFn: async () => {
            const data = await fetch('/test_api/account/personal_data.json').then(res => res.json())
            return data.items
        }
    })
}

export const useDeliveryAddressesQuery = () => {
    return useQuery({
        queryKey: ['deliveryAddresses'],
        queryFn: async () => {
            const data = await fetch('/test_api/account/delivery_addresses.json').then(res => res.json())
            return data.items
        }
    })
}

export const usePaymentDataQuery = () => {
    return useQuery({
        queryKey: ['paymentData'],
        queryFn: async () => {
            const data = await fetch('/test_api/account/payment_data.json').then(res => res.json())
            return data.items
        }
    })
}

export const useMyPhonesQuery = () => {
    return useQuery({
        queryKey: ['myPhones'],
        queryFn: async () => {
            const data = await fetch('/test_api/account/my_phones.json').then(res => res.json())
            return data.items
        }
    })
}

