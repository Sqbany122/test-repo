<template>
  <Modal :is-open="isOpen" @update:is-open="$emit('update:isOpen', $event)" @close="$emit('close')">
    <!-- Header -->
    <div class="flex flex-col gap-2 text-left">
      <div class="flex items-center gap-3 mb-2">
        <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="w-6 h-6 text-primary">
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
        <div>
          <h2 id="modal-title" class="text-lg leading-none font-semibold m-0 text-foreground">{{
            $t('auth.loginRegister')}}
          </h2>
          <p id="modal-description" class="text-muted-foreground text-sm">{{ $t('auth.loginRegisterDescription') }}</p>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex flex-col gap-2">
      <!-- Tab List -->
      <div role="tablist" aria-orientation="horizontal" data-slot="tabs-list"
        class="bg-muted text-muted-foreground h-9 items-center justify-center rounded-xl p-[3px] grid w-full grid-cols-2"
        tabindex="0" data-orientation="horizontal" style="outline: none;">
        <button type="button" role="tab" :aria-selected="activeTab === 'login'"
          :data-state="activeTab === 'login' ? 'active' : 'inactive'" data-slot="tabs-trigger" class="data-[state=active]:bg-card dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 
          focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground 
          inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-xl border border-transparent px-2 py-1 text-sm font-medium 
          whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 
          [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4" tabindex="-1"
          data-orientation="horizontal" @click="activeTab = 'login'">
          {{ $t('auth.login') }}
        </button>
        <button type="button" role="tab" :aria-selected="activeTab === 'register'"
          :data-state="activeTab === 'register' ? 'active' : 'inactive'" data-slot="tabs-trigger"
          class="data-[state=active]:bg-card dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 
          focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground 
          dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-xl border 
          border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] 
          focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4" tabindex="-1"
          data-orientation="horizontal" @click="activeTab = 'register'">
          {{ $t('auth.register') }}
        </button>
      </div>

      <!-- Login Tab Content -->
      <div v-show="activeTab === 'login'" role="tabpanel" class="flex-1 outline-none">
        <form @submit.prevent="handleLogin" class="flex flex-col gap-4">
          <!-- Email -->
          <div class="flex flex-col gap-2">
            <label for="login-email"
              class="flex items-center gap-2 text-sm leading-none font-medium select-none text-foreground">{{
                $t('auth.email') }}</label>
            <input id="login-email" v-model="loginForm.email" type="email" class="flex h-9 w-full min-w-0 rounded-md border border-input bg-input-background px-3 py-1 text-sm transition-all 
              outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-[3px] focus:ring-ring/20"
              :placeholder="$t('auth.email')" required />
          </div>

          <!-- Password -->
          <div class="flex flex-col gap-2">
            <label for="login-password"
              class="flex items-center gap-2 text-sm leading-none font-medium select-none text-foreground">{{
                $t('auth.password') }}</label>
            <input id="login-password" v-model="loginForm.password" type="password" class="flex h-9 w-full min-w-0 rounded-md border border-input bg-input-background px-3 py-1 text-sm transition-all outline-none 
              placeholder:text-muted-foreground focus:border-ring focus:ring-[3px] focus:ring-ring/20"
              placeholder="••••••••" required />
          </div>

          <!-- Remember Me & Forgot Password -->
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <button type="button" role="checkbox" aria-checked="false" data-state="unchecked" value="on"
                data-slot="checkbox"
                class="peer bg-input-background dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground 
                dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 
                aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 
                rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50"
                id="remember"></button>
              <label data-slot="label"
                class="flex items-center gap-2 font-medium select-none group-data-[disabled=true]:pointer-events-none 
              group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 cursor-pointer text-sm"
                for="remember">
                {{ $t('auth.rememberMe') }}
              </label>
            </div>

            <button data-slot="button" class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all 
              disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 
              [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] 
              aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive text-primary 
              underline-offset-4 hover:underline py-2 has-[>svg]:px-3 px-0 h-auto">
              {{ $t('auth.forgotPassword') }}
            </button>
          </div>

          <!-- Submit Button -->
          <button type="submit"
            class="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all outline-none bg-primary 
            text-primary-foreground h-10 rounded-md px-6 w-full border-none cursor-pointer hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50">
            {{ $t('auth.loginButton') }}
          </button>

          <!-- Switch to Register -->
          <p class="text-xs text-center text-muted-foreground m-0">
            {{ $t('auth.noAccount') }}
            <button class="text-primary hover:underline">{{ $t('auth.signUp') }}</button>
          </p>
        </form>
      </div>

      <!-- Register Tab Content -->
      <div v-show="activeTab === 'register'" role="tabpanel" class="flex-1 outline-none">
        <form @submit.prevent="handleRegister" class="flex flex-col gap-4">
          <!-- Name -->
          <div class="flex flex-col gap-2">
            <label for="register-name"
              class="flex items-center gap-2 text-sm leading-none font-medium select-none text-foreground">
              {{ $t('auth.fullName') }}
            </label>
            <input id="register-name" v-model="registerForm.name" type="text" class="flex h-9 w-full min-w-0 rounded-md border border-input bg-input-background px-3 py-1 text-sm transition-all 
              outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-[3px] focus:ring-ring/20"
              :placeholder="$t('auth.fullName')" required />
          </div>

          <!-- Email -->
          <div class="flex flex-col gap-2">
            <label for="register-email"
              class="flex items-center gap-2 text-sm leading-none font-medium select-none text-foreground">{{
                $t('auth.email') }}</label>
            <input id="register-email" v-model="registerForm.email" type="email" class="flex h-9 w-full min-w-0 rounded-md border border-input bg-input-background px-3 py-1 text-sm transition-all outline-none 
              placeholder:text-muted-foreground focus:border-ring focus:ring-[3px] focus:ring-ring/20"
              :placeholder="$t('auth.email')" required />
          </div>

          <!-- Password -->
          <div class="flex flex-col gap-2">
            <label for="register-password"
              class="flex items-center gap-2 text-sm leading-none font-medium select-none text-foreground">
              {{ $t('auth.password') }}
            </label>
            <input id="register-password" v-model="registerForm.password" type="password" class="flex h-9 w-full min-w-0 rounded-md border 
              border-input bg-input-background px-3 py-1 text-sm transition-all outline-none 
              placeholder:text-muted-foreground focus:border-ring focus:ring-[3px] focus:ring-ring/20"
              placeholder="••••••••" required />
          </div>

          <!-- Confirm Password -->
          <div class="flex flex-col gap-2">
            <label for="register-password-confirm"
              class="flex items-center gap-2 text-sm leading-none font-medium select-none text-foreground">{{
                $t('auth.confirmPassword') }}</label>
            <input id="register-password-confirm" v-model="registerForm.passwordConfirm" type="password" class="flex h-9 w-full min-w-0 rounded-md border border-input bg-input-background px-3 py-1 text-sm transition-all outline-none 
              placeholder:text-muted-foreground focus:border-ring focus:ring-[3px] focus:ring-ring/20"
              placeholder="••••••••" required />
          </div>

          <!-- Privacy Policy -->
          <div class="flex items-start gap-2">
            <button type="button" role="checkbox" aria-checked="false" data-state="unchecked" value="on"
              data-slot="checkbox" class="peer bg-input-background dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground 
              dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 
              aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 
              rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed 
              disabled:opacity-50 mt-1" id="terms">
            </button>
            <label data-slot="label" class="flex items-center gap-2 font-medium select-none group-data-[disabled=true]:pointer-events-none 
              group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 cursor-pointer 
              text-sm leading-relaxed" for="terms">{{ $t('auth.acceptTerms') }} <a href="#"
                class="text-primary hover:underline">{{ $t('auth.termsLink') }}</a> {{ $t('auth.or') }} <a href="#"
                class="text-primary hover:underline">{{ $t('auth.privacyLink') }}</a>
            </label>
          </div>

          <!-- Submit Button -->
          <button type="submit" class="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all 
            outline-none bg-primary text-primary-foreground h-10 rounded-md px-6 w-full border-none cursor-pointer 
            hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50"
            :disabled="!registerForm.acceptPrivacyPolicy">
            {{ $t('auth.createAccount') }}
          </button>

          <!-- Switch to Login -->
          <p class="text-xs text-center text-muted-foreground m-0">
            Masz już konto?
            <button type="button"
              class="text-primary bg-transparent border-none underline cursor-pointer text-xs p-0 hover:opacity-80"
              @click="activeTab = 'login'">
              {{ $t('auth.loginButton') }}
            </button>
          </p>
        </form>
      </div>
    </div>
  </Modal>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import Modal from '@/components/layout/Modal.vue'

const i18n = useI18n()

defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:isOpen', 'close', 'login', 'register'])

const activeTab = ref('login')

const loginForm = reactive({
  email: '',
  password: '',
  remember: false
})

const registerForm = reactive({
  name: '',
  email: '',
  password: '',
  passwordConfirm: '',
  acceptPrivacyPolicy: false
})

const handleLogin = () => {
  console.log('Login:', loginForm)
  emit('login', { ...loginForm })
  // Reset form after submission
  loginForm.email = ''
  loginForm.password = ''
  loginForm.remember = false
}

const handleRegister = () => {
  if (registerForm.password !== registerForm.passwordConfirm) {
    alert(i18n.t('auth.passwordsNotMatch'))
    return
  }
  if (!registerForm.acceptPrivacyPolicy) {
    alert(i18n.t('auth.mustAcceptPrivacy'))
    return
  }
  console.log('Register:', registerForm)
  emit('register', {
    name: registerForm.name,
    email: registerForm.email,
    password: registerForm.password
  })
  // Reset form after submission
  registerForm.name = ''
  registerForm.email = ''
  registerForm.password = ''
  registerForm.passwordConfirm = ''
  registerForm.acceptPrivacyPolicy = false
}
</script>
