import { useQuery } from '@tanstack/vue-query'
import { computed, unref } from 'vue'
import { useI18n } from 'vue-i18n'

const applySorting = (products, sortOption) => {
    const productsCopy = [...products]

    switch (sortOption) {
        case 'price-asc':
            return productsCopy.sort((a, b) => a.price - b.price)
        case 'price-desc':
            return productsCopy.sort((a, b) => b.price - a.price)
        case 'dataAmount-desc':
            return productsCopy.sort((a, b) => b.dataAmount - a.dataAmount)
        case 'duration-desc':
            return productsCopy.sort((a, b) => b.duration - a.duration)
        default:
            return productsCopy
    }
}

export const getProductsCollection = (filters = {}, sorting = 'price-asc') => {
    const { locale } = useI18n()

    return useQuery({
        queryKey: ['productsCollection', filters, sorting, locale],
        queryFn: async () => {
            // Unwrap the ref if it's a ref
            const filterValues = unref(filters)
            const sortValue = unref(sorting)
            
            const [productsData, dictData] = await Promise.all([
                fetch('/test_api/productsCollection.json').then(res => res.json()),
                fetch('/test_api/dict.json').then(res => res.json())
            ])

            let products = productsData.products

            // Jeśli filters jest pusty → zwróć całość (zmapowaną po filtrowaniu)
            if (filterValues && Object.keys(filterValues).length > 0 && !Object.keys(filterValues).every(key => filterValues[key].length === 0)) {
                const activeFilters = Object.fromEntries(
                    Object.entries(filterValues).filter(([_, v]) =>
                      v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0)
                    )
                );
                  
                if (Object.keys(activeFilters).length > 0) {
                    products = products.filter(item =>
                        Object.entries(activeFilters).every(([key, value]) => {
                            // Handle multiple values for the same filter (OR logic)
                            const filterValues = Array.isArray(value) ? value : [value];
                            
                            return filterValues.some(filterValue => {
                                if (typeof item[key] === 'string') {
                                    return item[key].toLowerCase() === String(filterValue).toLowerCase()
                                }
                            
                                if (typeof item[key] === 'number') {
                                    if (key === 'dataAmount') {
                                        if (filterValue === 51) {
                                            return item[key] >= 50
                                        } else {
                                            return item[key] <= Number(filterValue)
                                        }
                                    }
                                    return item[key] === Number(filterValue)
                                }
                            
                                if (Array.isArray(item[key])) {
                                    return item[key].includes(filterValue)
                                }
                            
                                return item[key] === filterValue
                            });
                        })
                    );
                }
            }

            // Apply sorting
            products = applySorting(products, sortValue)

            // Map values from dict
            return products.map(product => {
                const newProduct = { ...product }
                const currentLocale = locale.value

                // Keys to map from dict
                const dictKeys = ['location', 'type', 'additionalType', 'operator', 'coverage', 'duration', 'function']

                dictKeys.forEach(key => {
                    if (newProduct[key] !== undefined && dictData[key]) {
                        const dictEntry = dictData[key].find(d => d.id === newProduct[key])
                        if (dictEntry) {
                            newProduct[key] = dictEntry[`value_${currentLocale}`] || dictEntry['value_en']
                        }
                    }
                })

                return newProduct
            })
        }
    })
}
