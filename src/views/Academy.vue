<template>
    <UContainer class="max-w-screen-xl mx-auto px-4">
        <div class="text-center mb-12">
            <div class="inline-flex items-center justify-center size-16 rounded-full bg-primary/10 mb-4">
                <BookOpen class="size-8 text-primary" />
            </div>
            <h1 class="mb-4">Akademia Pana Kajetana</h1>
            <p class="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">Wszystko co musisz wiedzieć o instalacji,
                użytkowaniu i rozwiązywaniu problemów z kartami SIM i eSIM</p>
        </div>
        <div class="mb-12">
            <UTabs class="max-w-md mx-auto mb-6" color="primary" :items="items" v-model="activeTab" />
            <div v-if="activeTab === 'video'" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <TutorialVideoBox v-if="tutorialVideos" v-for="tutorialVideo in tutorialVideos" :key="tutorialVideo.id"
                    :tutorialVideo="tutorialVideo" />
            </div>
            <div v-if="activeTab === 'articles'" class="flex-1 outline-none space-y-4">
                <ArticleMinimalBox v-if="tutorialArticles" v-for="tutorialArticle in tutorialArticles"
                    :key="tutorialArticle.id" :tutorialArticle="tutorialArticle" />
            </div>
            <div v-if="activeTab === 'problems'" class="grid md:grid-cols-2 gap-4">
                <ProblemMinimalBox v-if="tutorialProblems" v-for="tutorialProblem in tutorialProblems"
                    :key="tutorialProblem.id" :tutorialProblem="tutorialProblem" />
            </div>
        </div>
        <div class="mb-12">
            <h2 class="text-center mb-8">Szybka pomoc według kategorii</h2>
            <div class="grid md:grid-cols-3 gap-6">
                <UCard
                    class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl hover:shadow-lg transition-shadow cursor-pointer px-6 py-6 text-center">
                    <div class="inline-flex items-center justify-center size-14 rounded-full bg-primary/10 mb-4">
                        <Smartphone class="size-7 text-primary" />
                    </div>
                    <h3 class="mb-2">Instalacja i aktywacja</h3>
                    <p class="text-sm text-muted-foreground mb-4">Jak aktywować kartę eSIM, zeskanować kod QR i
                        rozpocząć korzystanie</p>
                    <UButton size="sm" variant="outline" class="border-none rounded-md gap-2">
                        <span class="text-sm font-semibold">Zobacz tutoriale</span>
                    </UButton>
                </UCard>
                <UCard
                    class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl hover:shadow-lg transition-shadow cursor-pointer px-6 py-6 text-center">
                    <div class="inline-flex items-center justify-center size-14 rounded-full bg-primary/10 mb-4">
                        <Settings class="size-7 text-primary" />
                    </div>
                    <h3 class="mb-2">Konfiguracja i ustawienia</h3>
                    <p class="text-sm text-muted-foreground mb-4">Dual SIM, hotspot, roaming i inne zaawansowane
                        funkcje</p>
                    <UButton size="sm" variant="outline" class="border-none rounded-md gap-2">
                        <span class="text-sm font-semibold">Zobacz poradniki</span>
                    </UButton>
                </UCard>
                <UCard
                    class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl hover:shadow-lg transition-shadow cursor-pointer px-6 py-6 text-center">
                    <div class="inline-flex items-center justify-center size-14 rounded-full bg-primary/10 mb-4">
                        <Wifi class="size-7 text-primary" />
                    </div>
                    <h3 class="mb-2">Błędy i problemy</h3>
                    <p class="text-sm text-muted-foreground mb-4">Rozwiązywanie problemów z połączeniem, aktywacją i
                        Internetem</p>
                    <UButton size="sm" variant="outline" class="border-none rounded-md gap-2">
                        <span class="text-sm font-semibold">Zobacz rozwiązania</span>
                    </UButton>
                </UCard>
            </div>
        </div>
        <div class="mb-12">
            <UCard class="pb-6 p-8 text-center bg-primary">
                <div class="inline-flex items-center justify-center size-14">
                    <CircleQuestionMark class="size-12 text-white" />
                </div>
                <h2 class="text-white mb-4">Nie znalazłeś odpowiedzi?</h2>
                <p class="text-white/90 mb-6 max-w-2xl mx-auto">Sprawdź naszą rozszerzoną bazę FAQ lub skontaktuj
                    się z naszym zespołem wsparcia</p>
                <div class="flex gap-4 justify-center flex-wrap">
                    <UButton size="sm" class="border-none rounded-md gap-2 bg-card px-4 h-10" @click="navigateToFaq">
                        <BookOpen class="size-4 mr-2 text-primary" />
                        <span class="text-sm font-semibold text-primary">Zobacz FAQ</span>
                    </UButton>
                    <UButton size="sm" variant="outline"
                        class="border-none hover:bg-white/20 bg-white/10 rounded-md gap-2 px-4 h-10">
                        <CircleCheckBig class="size-4 mr-2 text-white" />
                        <span class="text-sm font-semibold text-white">Kontakt ze wsparciem</span>
                    </UButton>
                </div>
            </UCard>
        </div>
    </UContainer>
</template>

<script setup>
import { ref } from 'vue'
import { BookOpen, Settings, Smartphone, Wifi, CircleQuestionMark, CircleCheckBig } from 'lucide-vue-next'
import { useTutorialVideosQuery } from '@/services/tutorial/useTutorialVideosQuery'
import TutorialVideoBox from '@/components/tutorial/TutorialVideoBox.vue'
import ArticleMinimalBox from '@/components/tutorial/ArticleMinimalBox.vue'
import { useTutorialArticlesQuery } from '@/services/tutorial/useTutorialArticlesQuery'
import ProblemMinimalBox from '@/components/tutorial/ProblemMinimalBox.vue'
import { useTutorialProblemsQuery } from '@/services/tutorial/useTutorialProblemsQuery'
import { useRouter } from 'vue-router'

const router = useRouter()

const navigateToFaq = () => {
    router.push('/faq')
}

const { data: tutorialVideos, isLoading: isTutorialVideosLoading, error: tutorialVideosError } = useTutorialVideosQuery()
const { data: tutorialArticles, isLoading: isTutorialArticlesLoading, error: tutorialArticlesError } = useTutorialArticlesQuery()
const { data: tutorialProblems, isLoading: isTutorialProblemsLoading, error: tutorialProblemsError } = useTutorialProblemsQuery()

const activeTab = ref('video')

const items = ref([
    {
        label: 'Wideo',
        icon: 'i-lucide-video',
        slot: 'video',
        value: 'video'
    },
    {
        label: 'Artykuły',
        icon: 'i-lucide-book-open',
        slot: 'articles',
        value: 'articles'
    },
    {
        label: 'Problemy',
        icon: 'i-lucide-triangle-alert',
        slot: 'problems',
        value: 'problems'
    }
])
</script>