export const useAppToast = () => {
    const toast = useToast()

    const showInfoToast = (title, description) => {
        toast.add({
            title,
            description,
            icon: 'i-lucide-info',
            ui: {
                root: 'justify-center items-center',
            },
            progress: false,
            close: false
        })
    }

    return {
        showInfoToast
    }
}

