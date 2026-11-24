<template>
  <teleport to="body">
    <transition name="modal">
      <div v-if="show" class="fixed inset-0 z-50 grid place-items-center p-4">
        <div class="absolute inset-0 bg-[#0C2214]/60 backdrop-blur-sm" @click="emit('close')" aria-hidden="true"></div>
        <div
          role="dialog" aria-modal="true" aria-labelledby="join-title"
          class="relative w-full max-w-md bg-[#F4F6F1] rounded-[28px] p-6 sm:p-8 shadow-xl max-h-[90vh] overflow-y-auto"
        >
          <button @click="emit('close')" aria-label="Tutup form"
            class="absolute top-4 right-4 w-10 h-10 grid place-items-center rounded-full hover:bg-[#14532D]/10 active:scale-95 transition-all">
            <i class="fa-solid fa-xmark text-lg text-[#152219]/60"></i>
          </button>

          <div v-if="!done">
            <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#15803D]">
              <i :class="session.icon"></i> {{ session.sport }} • {{ session.day }}
            </span>
            <h3 id="join-title" class="mt-2 text-xl font-extrabold tracking-tight pr-8">Ikut: {{ session.title }}</h3>
            <p class="mt-1 text-sm text-[#152219]/60">{{ session.location }} — {{ session.time }}. {{ formatRupiah(session.price) }}.</p>

            <form @submit.prevent="submit" class="mt-5 space-y-4">
              <div>
                <label for="join-name" class="text-sm font-bold">Nama kamu</label>
                <input
                  id="join-name" v-model.trim="form.name" type="text" placeholder="cth: Bimo Aditya"
                  class="mt-1.5 w-full h-14 px-4 rounded-t-xl rounded-b-none bg-[#E4E9DD] border-b-2 border-[#152219]/30 outline-none text-sm font-medium placeholder:text-[#152219]/40 focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/30 transition-colors"
                />
                <p v-if="errors.name" class="mt-1 text-xs font-semibold text-red-700"><i class="fa-solid fa-circle-exclamation mr-1"></i>{{ errors.name }}</p>
              </div>
              <div>
                <label for="join-wa" class="text-sm font-bold">Nomor WA</label>
                <input
                  id="join-wa" v-model.trim="form.wa" type="tel" inputmode="tel" placeholder="cth: 0812xxxxxxx"
                  class="mt-1.5 w-full h-14 px-4 rounded-t-xl rounded-b-none bg-[#E4E9DD] border-b-2 border-[#152219]/30 outline-none text-sm font-medium placeholder:text-[#152219]/40 focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/30 transition-colors"
                />
                <p v-if="errors.wa" class="mt-1 text-xs font-semibold text-red-700"><i class="fa-solid fa-circle-exclamation mr-1"></i>{{ errors.wa }}</p>
              </div>
              <div>
                <label for="join-level" class="text-sm font-bold">Level main kamu</label>
                <select
                  id="join-level" v-model="form.level"
                  class="mt-1.5 w-full h-14 px-4 rounded-t-xl rounded-b-none bg-[#E4E9DD] border-b-2 border-[#152219]/30 outline-none text-sm font-medium focus:border-[#15803D] transition-colors"
                >
                  <option value="">— pilih salah satu —</option>
                  <option>Baru mulai / pemula</option>
                  <option>Lumayan bisa</option>
                  <option>Udah sering main</option>
                </select>
                <p v-if="errors.level" class="mt-1 text-xs font-semibold text-red-700"><i class="fa-solid fa-circle-exclamation mr-1"></i>{{ errors.level }}</p>
              </div>
              <label class="flex items-start gap-2.5 text-[13px] text-[#152219]/70 cursor-pointer">
                <input v-model="form.agree" type="checkbox" class="mt-1 w-4 h-4 accent-[#15803D]" />
                Aku janji dateng tepat waktu, atau kabarin minimal 3 jam sebelumnya kalau batal.
              </label>
              <p v-if="errors.agree" class="text-xs font-semibold text-red-700"><i class="fa-solid fa-circle-exclamation mr-1"></i>{{ errors.agree }}</p>
              <p v-if="submitError" class="text-xs font-semibold text-red-700"><i class="fa-solid fa-triangle-exclamation mr-1"></i>{{ submitError }}</p>
              <button
                type="submit"
                :disabled="sending"
                class="w-full h-12 rounded-full bg-[#14532D] text-white text-sm font-extrabold hover:bg-[#15803D] hover:shadow-md active:scale-95 transition-all duration-300 disabled:opacity-60 disabled:cursor-wait disabled:active:scale-100"
              >
                <template v-if="sending"><i class="fa-solid fa-spinner fa-spin mr-2"></i>Kirim pendaftaran…</template>
                <template v-else><i class="fa-solid fa-check mr-2"></i>Amankan Slot Aku</template>
              </button>
            </form>
          </div>

          <div v-else class="text-center py-4">
            <span class="mx-auto w-16 h-16 rounded-full bg-[#15803D] text-white grid place-items-center text-2xl">
              <i class="fa-solid fa-check"></i>
            </span>
            <h3 class="mt-4 text-xl font-extrabold">Slot aman, {{ firstName }}!</h3>
            <p class="mt-2 text-sm text-[#152219]/60 leading-relaxed">
              Sampai ketemu <strong>{{ session.day }}, {{ session.time }}</strong> di {{ session.location }}.
              Admin bakal konfirmasi lewat WA ke nomor kamu, jangan lupa bawa semangat (dan air minum).
            </p>
            <p v-if="demoMode" class="mt-3 text-[11px] font-semibold text-orange-700 bg-orange-100 rounded-xl px-3 py-2">
              <i class="fa-solid fa-circle-info mr-1"></i>Mode demo: data belum tersimpan ke database. Isi kredensial Supabase di file .env untuk mengaktifkan.
            </p>
            <button @click="emit('close')"
              class="mt-5 w-full h-12 rounded-full bg-lime-300 font-extrabold text-sm hover:bg-lime-200 active:scale-95 transition-all">
              Siap, Sampai Ketemu!
            </button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { reactive, ref, computed, watch } from 'vue'
import { formatRupiah } from '../data/sessions'
import { sendJoinRequest } from '../lib/forms'

const props = defineProps({
  show: { type: Boolean, default: false },
  session: { type: Object, required: true }
})
const emit = defineEmits(['close', 'joined'])

const form = reactive({ name: '', wa: '', level: '', agree: false })
const errors = reactive({ name: '', wa: '', level: '', agree: '' })
const done = ref(false)
const sending = ref(false)
const submitError = ref('')
const demoMode = ref(false)

watch(() => props.show, (v) => {
  if (v) {
    done.value = false
    sending.value = false
    submitError.value = ''
    demoMode.value = false
    form.name = ''; form.wa = ''; form.level = ''; form.agree = false
    errors.name = ''; errors.wa = ''; errors.level = ''; errors.agree = ''
  }
})

const firstName = computed(() => form.name.split(' ')[0] || 'kawan')

async function submit() {
  errors.name = form.name.length < 3 ? 'Tulis nama lengkap kamu ya, minimal 3 huruf.' : ''
  errors.wa = /^(\+62|08)\d{7,13}$/.test(form.wa.replace(/[\s-]/g, '')) ? '' : 'Nomor WA-nya cek lagi, contoh yang bener: 081234567890.'
  errors.level = form.level ? '' : 'Pilih level main kamu biar panitia bisa bagi tim.'
  errors.agree = form.agree ? '' : 'Centang dulu janji datengnya ya.'
  if (errors.name || errors.wa || errors.level || errors.agree) return
  if (sending.value) return

  submitError.value = ''
  sending.value = true
  try {
    const result = await sendJoinRequest({
      session: props.session,
      name: form.name,
      whatsapp: form.wa.replace(/[\s-]/g, ''),
      level: form.level
    })
    if (!result.ok) {
      submitError.value = result.error
      return
    }
    demoMode.value = Boolean(result.demo)
    done.value = true
    emit('joined')
  } catch {
    submitError.value = 'Gagal mengirim pendaftaran. Cek koneksi lalu coba lagi.'
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity .25s ease; }
.modal-enter-active > div:last-child, .modal-leave-active > div:last-child { transition: transform .3s cubic-bezier(0.2,0,0,1), opacity .25s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-from > div:last-child { transform: translateY(24px) scale(.97); opacity: 0; }
.modal-leave-to > div:last-child { transform: translateY(12px) scale(.98); opacity: 0; }
</style>
