import { useQuery } from '@tanstack/vue-query'

export const useTutorialArticlesQuery = () => {
    return useQuery({
        queryKey: ['tutorialArticles'],
        queryFn: async () => {
            const data = await fetch('/test_api/tutorial_articles.json').then(res => res.json())
            return data.tutorialArticles
        }
    })
}