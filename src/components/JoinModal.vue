<template>
  <teleport to="body">
    <transition name="modal">
      <div v-if="show" class="fixed inset-0 z-50 grid place-items-center p-4">
        <div class="absolute inset-0 bg-abyss/80 backdrop-blur-sm" @click="emit('close')" aria-hidden="true"></div>
        <div
          role="dialog" aria-modal="true" aria-labelledby="join-title"
          class="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg border border-line bg-abyss-2 p-6 shadow-2xl sm:p-8"
        >
          <button
            @click="emit('close')"
            aria-label="Tutup form"
            class="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-line text-ink-dim transition-colors hover:border-mint hover:text-mint active:scale-95"
          >
            <i class="fa-solid fa-xmark text-lg"></i>
          </button>

          <div v-if="!done">
            <span class="inline-flex items-center gap-2 rounded-full border border-mint/30 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-mint">
              <i :class="session.icon"></i> {{ session.sport }} • {{ session.day }}
            </span>
            <h3 id="join-title" class="display mt-4 pr-10 text-2xl">Ikut: {{ session.title }}</h3>
            <p class="mt-2 text-sm text-ink-dim">{{ session.location }} — {{ session.time }}. {{ formatRupiah(session.price) }}.</p>

            <form @submit.prevent="submit" class="mt-6 space-y-4">
              <div>
                <label for="join-name" class="text-sm font-semibold">Nama kamu</label>
                <input
                  id="join-name" v-model.trim="form.name" type="text" placeholder="cth: Bimo Aditya"
                  class="mt-1.5 h-12 w-full rounded-lg border border-line bg-abyss px-4 text-sm font-medium text-ink outline-none transition-colors placeholder:text-ink-dim/50 focus:border-mint focus:ring-2 focus:ring-mint/20"
                />
                <p v-if="errors.name" class="mt-1.5 text-xs font-semibold text-orange-300"><i class="fa-solid fa-circle-exclamation mr-1"></i>{{ errors.name }}</p>
              </div>
              <div>
                <label for="join-wa" class="text-sm font-semibold">Nomor WA</label>
                <input
                  id="join-wa" v-model.trim="form.wa" type="tel" inputmode="tel" placeholder="cth: 0812xxxxxxx"
                  class="mt-1.5 h-12 w-full rounded-lg border border-line bg-abyss px-4 text-sm font-medium text-ink outline-none transition-colors placeholder:text-ink-dim/50 focus:border-mint focus:ring-2 focus:ring-mint/20"
                />
                <p v-if="errors.wa" class="mt-1.5 text-xs font-semibold text-orange-300"><i class="fa-solid fa-circle-exclamation mr-1"></i>{{ errors.wa }}</p>
              </div>
              <div>
                <label for="join-level" class="text-sm font-semibold">Level main kamu</label>
                <select
                  id="join-level" v-model="form.level"
                  class="mt-1.5 h-12 w-full rounded-lg border border-line bg-abyss px-4 text-sm font-medium text-ink outline-none transition-colors focus:border-mint"
                >
                  <option value="">— pilih salah satu —</option>
                  <option>Baru mulai / pemula</option>
                  <option>Lumayan bisa</option>
                  <option>Udah sering main</option>
                </select>
                <p v-if="errors.level" class="mt-1.5 text-xs font-semibold text-orange-300"><i class="fa-solid fa-circle-exclamation mr-1"></i>{{ errors.level }}</p>
              </div>
              <label class="flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed text-ink-dim">
                <input v-model="form.agree" type="checkbox" class="mt-1 h-4 w-4 accent-mint" />
                Aku janji dateng tepat waktu, atau kabarin minimal 3 jam sebelumnya kalau batal.
              </label>
              <p v-if="errors.agree" class="text-xs font-semibold text-orange-300"><i class="fa-solid fa-circle-exclamation mr-1"></i>{{ errors.agree }}</p>
              <p v-if="submitError" class="text-xs font-semibold text-orange-300"><i class="fa-solid fa-triangle-exclamation mr-1"></i>{{ submitError }}</p>
              <button
                type="submit"
                :disabled="sending"
                class="btn-primary w-full disabled:cursor-wait disabled:opacity-60 disabled:active:scale-100"
              >
                <template v-if="sending"><i class="fa-solid fa-spinner fa-spin mr-2"></i>Kirim pendaftaran…</template>
                <template v-else><i class="fa-solid fa-check mr-2"></i>Amankan Slot Aku</template>
              </button>
            </form>
          </div>

          <div v-else class="py-4 text-center">
            <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint text-2xl text-abyss">
              <i class="fa-solid fa-check"></i>
            </span>
            <h3 class="display mt-4 text-2xl">Slot aman, {{ firstName }}!</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-dim">
              Sampai ketemu <strong class="text-ink">{{ session.day }}, {{ session.time }}</strong> di {{ session.location }}.
              Admin bakal konfirmasi lewat WA ke nomor kamu, jangan lupa bawa semangat (dan air minum).
            </p>
            <p v-if="demoMode" class="mt-3 rounded-lg border border-orange-400/30 bg-orange-400/10 px-3 py-2 text-[11px] font-semibold text-orange-200">
              <i class="fa-solid fa-circle-info mr-1"></i>Mode demo: data belum tersimpan ke database. Isi kredensial Supabase di file .env untuk mengaktifkan.
            </p>
            <button @click="emit('close')" class="btn-primary mt-5 w-full">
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
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}
.modal-enter-active > div:last-child,
.modal-leave-active > div:last-child {
  transition: transform 0.3s cubic-bezier(0.2, 0, 0, 1), opacity 0.25s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from > div:last-child {
  transform: translateY(24px) scale(0.97);
  opacity: 0;
}
.modal-leave-to > div:last-child {
  transform: translateY(12px) scale(0.98);
  opacity: 0;
}
</style>
