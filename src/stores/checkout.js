import { defineStore } from 'pinia'

export const useCheckoutStore = defineStore('checkout', {
    persist: true,
    state: () => ({
        steps: {
            personalData: {
                id: 1,
                name: 'Twoje dane',
                status: 'active', // 'pending', 'active', 'completed'
                icon: 'user'
            },
            delivery: {
                id: 2,
                name: 'Sposób dostawy',
                status: 'pending',
                icon: 'truck'
            },
            payment: {
                id: 3,
                name: 'Sposób płatności',
                status: 'pending',
                icon: 'credit-card'
            }
        },
        data: {
            clientType: 'private',
            personalData: {
                firstName: '',
                lastName: '',
                country: 'Polska',
                zipCode: '',
                city: '',
                street: '',
                phone: '',
                email: ''
            },
            companyData: {
                companyName: '',
                nip: '',
                firstName: '',
                lastName: '',
                country: 'Polska',
                zipCode: '',
                city: '',
                street: '',
                phone: '',
                email: ''
            },
            isDifferentDeliveryAddress: false,
            differentDeliveryAddressData: {
                street: '',
                zipCode: '',
                city: ''
            },
            deliveryMethod: {
                type: '',
                price: 0,
                data: {}
            },
            paymentMethod: ''
        }
    }),

    getters: {
        getStepStatus: (state) => (stepId) => {
            const step = Object.values(state.steps).find(s => s.id === stepId)
            return step?.status || null
        },
        isStepActive: (state) => (stepId) => {
            return state.currentStep === stepId
        },
        isStepCompleted: (state) => (stepId) => {
            const step = Object.values(state.steps).find(s => s.id === stepId)
            return step?.status === 'completed'
        },
        isStepPending: (state) => (stepId) => {
            const step = Object.values(state.steps).find(s => s.id === stepId)
            return step?.status === 'pending'
        },
        getAllSteps: (state) => {
            return Object.values(state.steps).sort((a, b) => a.id - b.id)
        },
        everyStepCompleted: (state) => {
            return Object.values(state.steps).every(s => s.status === 'completed')
        },
        isClientTypePrivate: (state) => {
            return state.data.clientType === 'private'
        },
        isClientTypeCompany: (state) => {
            return state.data.clientType === 'company'
        }
    },

    actions: {
        setCurrentStep(stepId) {
            this.currentStep = stepId
        },
        completeStep(stepId) {
            const step = Object.values(this.steps).find(s => s.id === stepId)
            if (step) {
                step.status = 'completed'
            }
        },
        activateStep(stepId) {
            // Set all steps before this to completed
            Object.values(this.steps).forEach(step => {
                if (step.id < stepId) {
                    step.status = 'completed'
                } else if (step.id === stepId) {
                    // Keep payment step completed if already completed
                    if (step.id === 3 && step.status === 'completed') {
                        // Keep it completed
                    } else if (step.id === 3 && this.data.paymentMethod) {
                        step.status = 'completed'
                    } else {
                        step.status = 'active'
                    }
                } else {
                    step.status = 'pending'
                }
            })
            this.currentStep = stepId
        },
        editStep(stepId) {
            // When editing, set this step to active and all steps below it to pending
            // But never change payment step if it's already completed
            Object.values(this.steps).forEach(step => {
                if (step.id === stepId) {
                    step.status = 'active'
                } else if (step.id > stepId) {
                    // Don't change payment step (id 3) if it's already completed
                    if (step.id === 3 && step.status === 'completed') {
                        return
                    }
                    step.status = 'pending'
                }
            })
            this.currentStep = stepId
        },
        getNextIncompleteStep(currentStepId) {
            // Find the next step that is not completed
            const allSteps = Object.values(this.steps).sort((a, b) => a.id - b.id)
            const nextStep = allSteps.find(s => s.id > currentStepId && s.status !== 'completed')
            return nextStep?.id || null
        },
        resetSteps() {
            Object.values(this.steps).forEach((step, index) => {
                step.status = index === 0 ? 'active' : 'pending'
            })
            this.currentStep = 1
        },
        setData(data) {
            this.data = { ...this.data, ...data }
        },
        clearCheckout() {
            // Reset all steps
            this.resetSteps()
            
            // Clear all checkout data
            this.data = {
                clientType: 'private',
                personalData: {
                    firstName: '',
                    lastName: '',
                    country: 'Polska',
                    zipCode: '',
                    city: '',
                    street: '',
                    phone: '',
                    email: ''
                },
                companyData: {
                    companyName: '',
                    nip: '',
                    firstName: '',
                    lastName: '',
                    country: 'Polska',
                    zipCode: '',
                    city: '',
                    street: '',
                    phone: '',
                    email: ''
                },
                isDifferentDeliveryAddress: false,
                differentDeliveryAddressData: {
                    street: '',
                    zipCode: '',
                    city: ''
                },
                deliveryMethod: {
                    type: '',
                    price: 0,
                    data: {}
                },
                paymentMethod: ''
            }
        }
    }
})