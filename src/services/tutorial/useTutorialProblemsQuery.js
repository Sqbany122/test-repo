import { useQuery } from '@tanstack/vue-query'

export const useTutorialProblemsQuery = () => {
    return useQuery({
        queryKey: ['tutorialProblems'],
        queryFn: async () => {
            const data = await fetch('/test_api/tutorial_problems.json').then(res => res.json())
            return data.tutorialProblems
        }
    })
}