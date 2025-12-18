import { useQuery } from '@tanstack/vue-query'

export const useTutorialVideosQuery = () => {
    return useQuery({
        queryKey: ['tutorialVideos'],
        queryFn: async () => {
            const data = await fetch('/test_api/tutorial_videos.json').then(res => res.json())
            return data.tutorialVideos
        }
    })
}