<template>
    <UContainer class="max-w-screen-xl mx-auto px-4">
        <div class="text-center mb-12">
            <div class="inline-flex items-center justify-center size-16 rounded-full bg-primary/10 mb-4">
                <CircleQuestionMark class="size-8 text-primary" />
            </div>
            <h1 class="mb-4">Najczęściej zadawane pytania</h1>
            <p class="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">Znajdź odpowiedzi na najczęstsze pytania
                dotyczące kart SIM i eSIM dla podróżnych</p>
            <div class="max-w-2xl mx-auto mb-12">
                <UInput class="w-full rounded-md" size="lg" type="text" data-slot="input" placeholder="Szukaj w FAQ..."
                    v-model="search">
                    <template #leading>
                        <Search class="size-5 text-muted-foreground" />
                    </template>
                </UInput>
            </div>
        </div>
        <div class="grid md:grid-cols-4 gap-4 mb-12">
            <a href="#general" class="flex flex-row items-center gap-2 border rounded-md p-4 bg-muted/50 border-none">
                <BookOpen class="size-5" />
                <span class="text-sm">Informacje ogólne</span>
            </a>
            <a href="#activation"
                class="flex flex-row items-center gap-2 border rounded-md p-4 bg-muted/50 border-none">
                <Smartphone class="size-5" />
                <span class="text-sm">Aktywacja i użytkowanie</span>
            </a>
            <a href="#technical" class="flex flex-row items-center gap-2 border rounded-md p-4 bg-muted/50 border-none">
                <Wifi class="size-5" />
                <span class="text-sm">Kwestie techniczne</span>
            </a>
            <a href="#billing" class="flex flex-row items-center gap-2 border rounded-md p-4 bg-muted/50 border-none">
                <CreditCard class="size-5" />
                <span class="text-sm">Płatności i zwroty</span>
            </a>
        </div>
        <div class="space-y-12">
            <div id="general">
                <div class="flex items-center gap-3 mb-6">
                    <div class="inline-flex items-center justify-center size-10 rounded-full bg-primary/10">
                        <BookOpen class="size-5 text-primary" />
                    </div>
                    <h2>Informacje ogólne</h2>
                </div>
                <UAccordion :items="filteredGeneralItems"
                    :ui="{ item: 'ring ring-default rounded-md px-6 mb-4 border-none', body: 'text-muted-foreground' }" />
            </div>
            <div id="activation">
                <div class="flex items-center gap-3 mb-6">
                    <div class="inline-flex items-center justify-center size-10 rounded-full bg-primary/10">
                        <Smartphone class="size-5 text-primary" />
                    </div>
                    <h2>Aktywacja i użytkowanie</h2>
                </div>
                <UAccordion :items="filteredActivationItems"
                    :ui="{ item: 'ring ring-default rounded-md px-6 mb-4 border-none', body: 'text-muted-foreground' }" />
            </div>
            <div id="technical">
                <div class="flex items-center gap-3 mb-6">
                    <div class="inline-flex items-center justify-center size-10 rounded-full bg-primary/10">
                        <Wifi class="size-5 text-primary" />
                    </div>
                    <h2>Kwestie techniczne</h2>
                </div>
                <UAccordion :items="filteredTechnicalItems"
                    :ui="{ item: 'ring ring-default rounded-md px-6 mb-4 border-none', body: 'text-muted-foreground' }" />
            </div>
            <div id="billing">
                <div class="flex items-center gap-3 mb-6">
                    <div class="inline-flex items-center justify-center size-10 rounded-full bg-primary/10">
                        <CreditCard class="size-5 text-primary" />
                    </div>
                    <h2>Płatności i zwroty</h2>
                </div>
                <UAccordion :items="filteredBillingItems"
                    :ui="{ item: 'ring ring-default rounded-md px-6 mb-4 border-none', body: 'text-muted-foreground' }" />
            </div>
        </div>
        <UCard class="p-6 bg-muted mt-16">
            <div class="text-center max-w-2xl mx-auto">
                <MessageCircle class="size-12 text-primary mx-auto mb-4" />
                <h2 class="mb-4">Nie znalazłeś odpowiedzi?</h2>
                <p class="text-muted-foreground mb-6">Nasz zespół wsparcia jest dostępny 7 dni w tygodniu, aby pomóc Ci
                    w każdej
                    sprawie</p>
                <div class="flex flex-wrap gap-4 justify-center">
                    <UButton size="lg" class="gap-3 px-4" @click="navigateToContact">
                        <Phone class="size-4 mr-2" />
                        <span class="font-semibold">Skontaktuj się z nami</span>
                    </UButton>
                    <UButton size="lg" class="gap-3 px-4 bg-card">
                        <Mail class="size-4 text-primary" />
                        <span class="text-primary">Wyślij email</span>
                    </UButton>
                </div>
                <div class="mt-6 pt-6 border-t">
                    <p class="text-sm text-muted-foreground">Czas odpowiedzi: &lt; 2 godziny | Dostępność: 7/7 | Email:
                        support@kartysimusa.pl</p>
                </div>
            </div>
        </UCard>
        <div class="mt-16">
            <h2 class="text-center mb-8">Popularne zasoby</h2>
            <div class="grid md:grid-cols-3 gap-6">
                <UCard class="p-6 hover:shadow-lg transition-shadow cursor-pointer" @click="navigateToCompatibility">
                    <div class="flex flex-col">
                        <Smartphone class="size-8 text-primary mb-3" />
                        <h3 class="mb-2">Sprawdź kompatybilność</h3>
                        <p class="text-sm text-muted-foreground">Upewnij się, że Twój telefon obsługuje eSIM</p>
                    </div>
                </UCard>
                <UCard class="p-6 hover:shadow-lg transition-shadow cursor-pointer" @click="navigateToCoverageMap">
                    <div class="flex flex-col">
                        <Globe class="size-8 text-primary mb-3" />
                        <h3 class="mb-2">Mapa zasięgu</h3>
                        <p class="text-sm text-muted-foreground">Zobacz dokładny zasięg w Twojej lokalizacji</p>
                    </div>
                </UCard>
                <UCard class="p-6 hover:shadow-lg transition-shadow cursor-pointer" @click="navigateToPackages">
                    <div class="flex flex-col">
                        <Shield class="size-8 text-primary mb-3" />
                        <h3 class="mb-2">Nasze pakiety</h3>
                        <p class="text-sm text-muted-foreground">Przeglądaj wszystkie dostępne plany</p>
                    </div>
                </UCard>
            </div>
        </div>
    </UContainer>
</template>

<script setup>
import {
    Search,
    CircleQuestionMark,
    BookOpen,
    Smartphone,
    Wifi,
    CreditCard,
    MessageCircle,
    Phone,
    Mail,
    Globe,
    Shield,
} from 'lucide-vue-next'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
const search = ref('')
const router = useRouter()

const filteredGeneralItems = computed(() => {
    return generalItems.filter(item => item.label.toLowerCase().includes(search.value.toLowerCase()))
})
const filteredActivationItems = computed(() => {
    return activationItems.filter(item => item.label.toLowerCase().includes(search.value.toLowerCase()))
})
const filteredTechnicalItems = computed(() => {
    return technicalItems.filter(item => item.label.toLowerCase().includes(search.value.toLowerCase()))
})
const filteredBillingItems = computed(() => {
    return billingItems.filter(item => item.label.toLowerCase().includes(search.value.toLowerCase()))
})

const navigateToContact = () => {
    router.push('/contact')
}

const navigateToCompatibility = () => {
    router.push('/compatibility')
}

const navigateToCoverageMap = () => {
    router.push('/coverage-map')
}

const navigateToPackages = () => {
    router.push('/products')
}

const generalItems = [
    {
        label: 'Co to jest eSIM i czym różni się od tradycyjnej karty SIM?',
        content: 'eSIM (embedded SIM) to cyfrowa karta SIM wbudowana w Twój telefon. W przeciwieństwie do fizycznej karty SIM, nie musisz wkładać żadnej plastikowej karty - wystarczy zeskanować kod QR, aby aktywować plan. eSIM jest bardziej elastyczna, pozwala na przechowywanie wielu profili i można ją aktywować natychmiast po zakupie.'
    },
    {
        label: 'Jak sprawdzić, czy mój telefon obsługuje eSIM?',
        content: "Większość nowszych smartfonów (iPhone XS i nowsze, Samsung Galaxy S20 i nowsze, Google Pixel 3 i nowsze) obsługuje eSIM. Aby to sprawdzić, użyj naszego narzędzia sprawdzania kompatybilności lub sprawdź w ustawieniach telefonu opcję 'Dodaj plan komórkowy' lub 'eSIM'. Na iOS możesz też wpisać *#06# - jeśli zobaczysz numer EID, Twój telefon obsługuje eSIM."
    },
    {
        label: 'Czy mogę używać mojej aktualnej karty SIM równocześnie z kartą od kartysimusa.pl?',
        content: "Tak! Większość telefonów obsługuje funkcję Dual SIM, dzięki czemu możesz używać swojej lokalnej karty SIM do odbierania połączeń i SMS-ów, jednocześnie korzystając z naszej karty do Internetu w podróży. W ustawieniach telefonu możesz wybrać, której karty używać do danych mobilnych."
    },
    {
        label: 'Jak długo przed podróżą mogę kupić kartę?',
        content: 'Możesz kupić kartę w dowolnym momencie! Okres ważności planu rozpoczyna się dopiero w momencie aktywacji, nie w momencie zakupu. To oznacza, że możesz kupić kartę nawet miesiące przed podróżą i aktywować ją dopiero gdy będziesz na miejscu lub tuż przed wylotem.'
    },
    {
        label: 'Czy otrzymam numer telefonu amerykańskiego?',
        content: "To zależy od wybranego planu.Plany typu 'Data Only'(tylko internet) nie zawierają numeru telefonu - są przeznaczone wyłącznie do dostępu do Internetu.Plany typu 'Voice & Data' zawierają pełny numer amerykański, który możesz używać do połączeń i SMS - ów."
    },
    {
        label: 'Czy mogę używać mojego planu w wielu krajach?',
        content: "Tak! Oferujemy plany regionalne, które działają w wielu krajach. Na przykład, plan 'Ameryka Północna' działa w USA, Kanadzie i Meksyku. Sprawdź szczegóły każdego planu, aby zobaczyć listę obsługiwanych krajów."
    }
]
const activationItems = [
    {
        label: 'Jak aktywować kartę?',
        content: "Aktywacja jest bardzo prosta: 1) Po zakupie otrzymasz email z kodem QR, 2) W ustawieniach telefonu wybierz 'Dodaj plan komórkowy' lub 'eSIM', 3) Zeskanuj kod QR, 4) Postępuj zgodnie z instrukcjami na ekranie. Cały proces zajmuje około 2-3 minut. Szczegółową instrukcję wideo znajdziesz w emailu aktywacyjnym."
    },
    {
        label: 'Kiedy powinienem aktywować kartę?',
        content: "Najlepiej aktywować kartę gdy jesteś już w miejscu docelowym lub tuż przed wylotem (jeśli masz dostęp do WiFi na lotnisku). Pamiętaj, że okres ważności planu (np. 7, 15 lub 30 dni) rozpoczyna się w momencie aktywacji, nie zakupu."
    },
    {
        label: 'Czy potrzebuję Internetu do aktywacji eSIM?',
        content: "Tak, do pierwszej aktywacji eSIM potrzebujesz połączenia z Internetem (WiFi). Po aktywacji będziesz mógł korzystać z danych mobilnych bez WiFi. Dlatego zalecamy aktywację w hotelu, na lotnisku lub w miejscu z dostępem do WiFi."
    },
    {
        label: 'Co zrobić, jeśli kod QR się nie skanuje?',
        content: "Jeśli masz problem ze skanowaniem kodu QR: 1) Upewnij się, że ekran jest czysty i dobrze oświetlony, 2) Spróbuj wyświetlić kod QR na innym urządzeniu, 3) W emailu znajdziesz również kod aktywacyjny SM-DP+ i kod aktywacji, które możesz wpisać ręcznie. Jeśli problem nadal występuje, skontaktuj się z naszym wsparciem."
    },
    {
        label: 'Czy mogę usunąć i ponownie zainstalować eSIM?',
        content: "Nie zalecamy usuwania profilu eSIM, ponieważ może to uniemożliwić ponowną aktywację bez kontaktu z wsparciem. Jeśli musisz tymczasowo wyłączyć eSIM, użyj funkcji 'Wyłącz tę linię' w ustawieniach telefonu zamiast usuwać profil."
    },
    {
        label: 'Jak sprawdzić ile danych mi zostało?',
        content: "Możesz sprawdzić zużycie danych w kilku sposób: 1) W ustawieniach telefonu w sekcji 'Dane komórkowe', 2) Większość planów ma dedykowany portal online (link w emailu aktywacyjnym), 3) Możesz też wysłać SMS na specjalny numer (szczegóły w emailu)."
    }
]
const technicalItems = [
    {
        label: 'Jakie prędkości Internetu mogę się spodziewać?',
        content: "Nasze karty działają w sieciach 4G LTE i 5G (w zależności od planu i dostępności sieci). Typowe prędkości to 20-100 Mbps dla 4G LTE i 100-500 Mbps dla 5G. Rzeczywiste prędkości zależą od lokalizacji, obciążenia sieci i urządzenia."
    },
    {
        label: 'Czy mogę używać hotspota / tethering?',
        content: "Tak! Wszystkie nasze plany obsługują funkcję hotspota, dzięki czemu możesz udostępnić Internet innym urządzeniom (laptop, tablet). Pamiętaj, że zużycie danych przez hotspot jest wliczone w Twój limit transferu."
    },
    {
        label: 'Co się stanie, gdy wyczerpię limit danych?',
        content: "To zależy od planu: 1) Plany z określonym limitem (np. 10GB) - Internet zostanie wyłączony po wyczerpaniu limitu, 2) Plany 'unlimited' - po wyczerpaniu limitu priorytetowego prędkość może zostać ograniczona do 512 kbps. Zawsze możesz dokupić dodatkowy pakiet danych przez nasz portal."
    },
    {
        label: 'Które operatorzy są obsługiwani w USA?',
        content: "Nasze karty działają w sieciach największych operatorów w USA: T-Mobile, AT&T i ich partnerów w roamingu. Dzięki temu masz dostęp do najlepszego zasięgu w całym kraju. Szczegółową mapę zasięgu znajdziesz na naszej stronie."
    },
    {
        label: 'Co zrobić, jeśli nie mogę się połączyć z siecią?',
        content: "Jeśli masz problemy z połączeniem: 1) Upewnij się, że eSIM jest aktywny w ustawieniach, 2) Włącz i wyłącz tryb samolotowy, 3) Sprawdź, czy dane mobilne są włączone dla tego profilu, 4) Zrestartuj telefon, 5) Sprawdź ustawienia APN (szczegóły w emailu). Jeśli problem nadal występuje, skontaktuj się z naszym wsparciem 24/7."
    },
    {
        label: 'Czy mogę odbierać połączenia na mojej polskiej karcie SIM?',
        content: "Tak! W konfiguracji Dual SIM możesz ustawić naszą kartę jako domyślną dla danych mobilnych, a swoją polską kartę do połączeń i SMS-ów. W ten sposób będziesz mógł odbierać połączenia na swoim polskim numerze, jednocześnie korzystając z taniego Internetu z naszej karty."
    }
]
const billingItems = [
    {
        label: 'Jakie metody płatności są akceptowane?',
        content: "Akceptujemy wszystkie główne karty kredytowe i debetowe (Visa, Mastercard, American Express), BLIK, przelewy bankowe oraz PayPal. Wszystkie transakcje są w pełni zabezpieczone i szyfrowane."
    },
    {
        label: 'Czy mogę otrzymać fakturę VAT?',
        content: "Tak, automatycznie generujemy faktury VAT dla wszystkich zakupów. Faktura zostanie wysłana na email podany przy zamówieniu. Jeśli potrzebujesz faktury na firmę, podaj dane NIP podczas finalizacji zamówienia."
    },
    {
        label: 'Jaka jest polityka zwrotów?',
        content: "Oferujemy 14-dniową gwarancję zwrotu pieniędzy dla nieaktywowanych kart. Jeśli z jakiegokolwiek powodu zmienisz plany przed aktywacją, otrzymasz pełny zwrot. Po aktywacji karty zwroty są możliwe tylko w przypadku udokumentowanych problemów technicznych."
    },
    {
        label: 'Czy są jakieś ukryte opłaty?',
        content: "Nie! Cena, którą widzisz, jest ceną końcową. Nie ma opłat aktywacyjnych, ukrytych kosztów ani dodatkowych prowizji. Wszystkie podatki są wliczone w cenę."
    },
    {
        label: 'Czy mogę przedłużyć lub doładować plan?',
        content: "Tak! Możesz w każdej chwili przedłużyć plan lub dodać więcej danych przez nasz portal online. Oferujemy również funkcję auto-renewal dla stałych klientów. Jeśli planujesz dłuższy pobyt, możesz też od razu kupić plan na 30 dni."
    },
    {
        label: 'Czy oferujecie zniżki dla grup lub firm?',
        content: "Tak! Oferujemy specjalne ceny dla zakupów grupowych (10+ kart) oraz programy dla firm i biur podróży. Skontaktuj się z naszym działem sprzedaży korporacyjnej, aby otrzymać indywidualną ofertę."
    }
]
</script>