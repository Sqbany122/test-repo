<template>
    <UContainer class="max-w-screen-xl mx-auto px-4">
        <div class="text-center mb-12">
            <div class="inline-flex items-center justify-center size-16 rounded-full bg-primary/10 mb-4">
                <Star class="size-8 text-primary" />
            </div>
            <h1 class="mb-4">Opinie naszych klientów</h1>
            <p class="text-muted-foreground text-lg mb-8 mx-auto">Dołącz do ponad 10,000 zadowolonych
                podróżnych, którzy zaufali KartySIMusa.pl</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <UCard class="p-6">
                <div class="flex flex-col items-center justify-center">
                    <Star class="size-8 text-primary mx-auto mb-2" />
                    <p class="text-2xl mb-1">4.9/5</p>
                    <p class="text-sm text-muted-foreground">Średnia ocena</p>
                </div>
            </UCard>
            <UCard class="p-6">
                <div class="flex flex-col items-center justify-center">
                    <Quote class="size-8 text-primary mx-auto mb-2" />
                    <p class="text-2xl mb-1">2,015</p>
                    <p class="text-sm text-muted-foreground">Liczba opinii</p>
                </div>
            </UCard>
            <UCard class="p-6">
                <div class="flex flex-col items-center justify-center">
                    <CircleCheckBig class="size-8 text-primary mx-auto mb-2" />
                    <p class="text-2xl mb-1">98%</p>
                    <p class="text-sm text-muted-foreground">Zweryfikowane zakupy</p>
                </div>
            </UCard>
            <UCard class="p-6">
                <div class="flex flex-col items-center justify-center">
                    <TrendingUp class="size-8 text-primary mx-auto mb-2" />
                    <p class="text-2xl mb-1">96%</p>
                    <p class="text-sm text-muted-foreground">Polecają nas</p>
                </div>
            </UCard>
        </div>
        <div class="grid lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2 space-y-6">
                <ReviewBox v-for="review in reviews" :key="review.id" :review="review" />
            </div>
            <div class="lg:col-span-1">
                <div class="sticky top-24 space-y-6">
                    <UCard class="p-6">
                        <div class="text-center mb-6">
                            <div class="text-5xl mb-2">4.9</div>
                            <div class="flex items-center justify-center gap-1 mb-2">
                                <Star v-for="i in 5" :key="i" class="size-5 fill-black" />
                            </div>
                            <p class="text-sm text-muted-foreground">Na podstawie 2,015 opinii</p>
                        </div>
                        <div class="space-y-3">
                            <div v-for="reviewCount in reviewsCount" :key="reviewCount.rating"
                                class="flex items-center gap-3">
                                <div class="flex items-center gap-1 w-12 shrink-0">
                                    <span class="text-sm">{{ reviewCount.rating }}</span>
                                    <Star class="size-3 fill-black" />
                                </div>
                                <div class="w-full bg-muted/70 relative h-2 overflow-hidden rounded-full flex-1">
                                    <div class="bg-primary h-full w-full flex-1 transition-all"
                                        :style="{ width: `${(reviewCount.count / data?.totalReviews) * 100}%` }">
                                    </div>
                                </div>
                                <span class="text-sm text-muted-foreground w-12 text-right">{{ reviewCount.count
                                    }}</span>
                            </div>
                        </div>
                    </UCard>
                    <UCard class="p-6 bg-muted/50 text-center">
                        <div class="mb-3 flex flex-col items-center justify-center">
                            <Star class="size-12 fill-black" />
                        </div>
                        <h4 class="mb-2">Oceny Trustpilot</h4>
                        <p class="text-muted-foreground text-sm mb-4">Zobacz nasze oceny na platformie Trustpilot
                        </p>
                        <div class="flex items-center justify-center gap-1 mb-2">
                            <Star v-for="i in 5" :key="i" class="size-4 fill-black text-black" />
                        </div>
                        <p class="text-sm"><span>4.9/5</span><span class="text-muted-foreground"> • 2,015
                                opinii</span></p>
                    </UCard>
                    <UCard class="p-6">
                        <h4 class="mb-4">Dlaczego warto nam zaufać?</h4>
                        <div class="space-y-3 text-sm">
                            <div class="flex items-center gap-2">
                                <div class="size-2 rounded-full bg-green-600"></div><span
                                    class="text-muted-foreground">Wsparcie 7/7</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <div class="size-2 rounded-full bg-green-600"></div><span
                                    class="text-muted-foreground">Gwarancja zwrotu</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <div class="size-2 rounded-full bg-green-600"></div><span
                                    class="text-muted-foreground">Bezpieczne płatności</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <div class="size-2 rounded-full bg-green-600"></div><span
                                    class="text-muted-foreground">10M+ klientów</span>
                            </div>
                        </div>
                    </UCard>
                </div>
            </div>
        </div>
        <div class="mt-16 max-w-4xl mx-auto">
            <div class="border-t pt-12">
                <h2 class="mb-6">Opinie o kartach SIM i eSIM do USA - Dlaczego warto wybrać KartySIMusa.pl?</h2>
                <div class="prose prose-neutral max-w-none space-y-4 text-muted-foreground">
                    <p>KartySIMusa.pl to zaufany dostawca kart SIM i eSIM do Stanów Zjednoczonych, który od lat pomaga
                        polskim podróżnym pozostać w kontakcie podczas podróży. Nasze ponad 2000 pozytywnych opinii to
                        dowód na to, że zapewniamy najwyższą jakość usług i produktów.</p>
                    <h3 class="text-foreground mt-8 mb-4">Co mówią nasi klienci o kartach eSIM do USA?</h3>
                    <p>Użytkownicy szczególnie cenią sobie natychmiastową dostawę kart eSIM – kod QR otrzymujesz w ciągu
                        kilku minut od zakupu, co oznacza że możesz aktywować kartę jeszcze przed wylotem lub zaraz po
                        wylądowaniu w USA. Klienci podróżujący do Nowego Jorku, Los Angeles, Miami czy San Francisco
                        potwierdzają doskonałe pokrycie sieci T-Mobile i AT&amp;T oraz szybki internet 5G.</p>
                    <h3 class="text-foreground mt-8 mb-4">Karty SIM do USA – najlepsze ceny na rynku</h3>
                    <p>W opiniach klienci regularnie podkreślają konkurencyjne ceny naszych kart SIM i eSIM. Oferujemy
                        pakiety od 1GB do nielimitowanych danych, z okresami ważności od 7 do 30 dni. Dzięki regularnym
                        promocjom i programowi rabatowemu dla stałych klientów, możesz zaoszczędzić nawet 30% na
                        zakupach kart do USA i Kanady.</p>
                    <h3 class="text-foreground mt-8 mb-4">Wsparcie techniczne i obsługa klienta</h3>
                    <p>Opinie naszych klientów potwierdzają, że nasz zespół wsparcia odpowiada na pytania średnio w 15
                        minut. Dostępni jesteśmy 7 dni w tygodniu przez czat online, email oraz telefon. Pomagamy w
                        kwestiach aktywacji karty, konfiguracji APN, sprawdzania kompatybilności telefonu z eSIM oraz
                        rozwiązywania problemów technicznych.</p>
                    <h3 class="text-foreground mt-8 mb-4">Karty SIM do USA i Kanady – jedno rozwiązanie na dwa kraje
                    </h3>
                    <p>Wielu naszych klientów podróżujących służbowo lub turystycznie docenia fakt, że nasze karty
                        działają zarówno w USA jak i Kanadzie bez dodatkowych opłat. To idealne rozwiązanie dla osób
                        planujących road trip przez Amerykę Północną lub odwiedzających obydwa kraje w ramach jednej
                        podróży.</p>
                    <h3 class="text-foreground mt-8 mb-4">Funkcja hotspot – podziel się internetem z rodziną</h3>
                    <p>Zgodnie z opiniami, funkcja hotspot cieszy się ogromną popularnością wśród rodzin i grup
                        przyjaciół. Zamiast kupować osobne karty dla każdego członka rodziny, możesz udostępnić internet
                        z jednej karty nawet 4-5 urządzeniom. Klienci potwierdzają, że działa to bez zarzutu i pozwala
                        znacznie zaoszczędzić na kosztach połączenia.</p>
                    <h3 class="text-foreground mt-8 mb-4">Aktywuj kartę kiedy chcesz</h3>
                    <p>Nasi klienci bardzo cenią elastyczność aktywacji. Możesz kupić kartę nawet kilka miesięcy przed
                        wyjazdem (np. podczas promocji) i aktywować ją dopiero w dniu wylotu lub po przylocie do USA.
                        Okres ważności karty rozpoczyna się dopiero w momencie aktywacji, więc nie musisz się spieszyć z
                        zakupem w ostatniej chwili.</p>
                    <h3 class="text-foreground mt-8 mb-4">Zaufanie potwierdzone certyfikatami</h3>
                    <p>98% naszych opinii pochodzi od zweryfikowanych zakupów, a średnia ocena 4.9/5 stawia nas w
                        czołówce dostawców kart SIM do USA w Polsce. Jesteśmy dumni z certyfikatów jakości i tysięcy
                        zadowolonych klientów, którzy wracają do nas przy kolejnych podróżach do Stanów Zjednoczonych.
                    </p>
                    <div class="bg-muted p-6 rounded-lg mt-8">
                        <h4 class="text-foreground mb-3">Dołącz do społeczności zadowolonych podróżnych</h4>
                        <p class="mb-0">Sprawdź sam dlaczego ponad 10,000 Polaków wybrało KartySIMusa.pl jako swojego
                            dostawcę internetu w USA. Zamów kartę eSIM lub fizyczną kartę SIM już dziś i ciesz się
                            bezproblemowym połączeniem podczas podróży. Masz pytania? Nasz zespół chętnie pomoże wybrać
                            najlepszy pakiet dla Twoich potrzeb.</p>
                    </div>
                </div>
            </div>
        </div>
    </UContainer>
</template>

<script setup>
import { computed } from 'vue'
import { Star, Quote, CircleCheckBig, TrendingUp } from 'lucide-vue-next'
import { useReviewsQuery } from '@/services/reviews/useReviewsQuery'
import ReviewBox from '@/components/reviews/ReviewBox.vue'

const { data, isLoading: isReviewsLoading, error: reviewsError } = useReviewsQuery()
const reviews = computed(() => data.value?.reviews || [])
const reviewsCount = computed(() => data.value?.reviewsCount || [])
</script>