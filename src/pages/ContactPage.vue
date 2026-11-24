<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
    <div class="text-center max-w-xl mx-auto">
      <p class="text-xs font-bold uppercase tracking-widest text-[#15803D]">Kontak</p>
      <h1 class="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight">Mau nanya atau usul sesi baru?</h1>
      <p class="mt-2 text-sm text-[#152219]/60">Chat aja, biasanya dibales di hari yang sama (kecuali lagi pada main, ya sabar dikit).</p>
    </div>

    <div class="mt-8 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
      <div class="space-y-3">
        <a v-for="c in channels" :key="c.title" :href="c.href"
          class="group flex items-center gap-4 bg-[#EDF2E7] rounded-3xl p-5 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-300">
          <span class="w-12 h-12 shrink-0 rounded-2xl grid place-items-center text-white text-lg" :style="{ background: c.color }">
            <i :class="c.icon"></i>
          </span>
          <span>
            <span class="block font-bold text-sm">{{ c.title }}</span>
            <span class="block text-[13px] text-[#152219]/55">{{ c.value }}</span>
          </span>
          <i class="fa-solid fa-arrow-up-right ml-auto text-[#152219]/30 group-hover:text-[#15803D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"></i>
        </a>
        <div class="bg-[#14532D] text-white rounded-3xl p-6 shadow-lg relative overflow-hidden">
          <div class="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-lime-300/20 blur-3xl" aria-hidden="true"></div>
          <p class="relative font-bold text-sm"><i class="fa-solid fa-clock mr-2 text-lime-300"></i>Jam respon admin</p>
          <p class="relative mt-1 text-[13px] text-white/70">Senin–Sabtu, 09.00–21.00. Minggu slow respon karena ikut gowes.</p>
        </div>
      </div>

      <div class="bg-[#EDF2E7] rounded-[28px] p-6 sm:p-8 shadow-sm">
        <div v-if="!sent">
          <h2 class="font-extrabold text-lg">Kirim pesan</h2>
          <p class="text-[13px] text-[#152219]/55 mt-0.5">Mau nanya jadwal, usul sesi baru, atau sekadar say hi — bebas.</p>
          <form @submit.prevent="submit" class="mt-5 space-y-4" novalidate>
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label for="ct-name" class="text-sm font-bold">Nama</label>
                <input id="ct-name" v-model.trim="form.name" type="text" placeholder="Nama kamu"
                  class="mt-1.5 w-full h-14 px-4 rounded-t-xl rounded-b-none bg-[#DDE4D6] border-b-2 border-[#152219]/30 outline-none text-sm font-medium placeholder:text-[#152219]/40 focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/30 transition-colors" />
                <p v-if="errors.name" class="mt-1 text-xs font-semibold text-red-700">{{ errors.name }}</p>
              </div>
              <div>
                <label for="ct-email" class="text-sm font-bold">Email</label>
                <input id="ct-email" v-model.trim="form.email" type="email" placeholder="nama@email.com"
                  class="mt-1.5 w-full h-14 px-4 rounded-t-xl rounded-b-none bg-[#DDE4D6] border-b-2 border-[#152219]/30 outline-none text-sm font-medium placeholder:text-[#152219]/40 focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/30 transition-colors" />
                <p v-if="errors.email" class="mt-1 text-xs font-semibold text-red-700">{{ errors.email }}</p>
              </div>
            </div>
            <div>
              <label for="ct-topic" class="text-sm font-bold">Keperluan</label>
              <select id="ct-topic" v-model="form.topic"
                class="mt-1.5 w-full h-14 px-4 rounded-t-xl rounded-b-none bg-[#DDE4D6] border-b-2 border-[#152219]/30 outline-none text-sm font-medium focus:border-[#15803D] transition-colors">
                <option value="">— pilih salah satu —</option>
                <option>Nanya jadwal / slot sesi</option>
                <option>Usul bikin sesi baru</option>
                <option>Kendala pendaftaran</option>
                <option>Kerja sama / sewa lapangan</option>
                <option>Lainnya</option>
              </select>
              <p v-if="errors.topic" class="mt-1 text-xs font-semibold text-red-700">{{ errors.topic }}</p>
            </div>
            <div>
              <label for="ct-msg" class="text-sm font-bold">Pesan</label>
              <textarea id="ct-msg" v-model.trim="form.message" rows="4" placeholder="Ceritain aja selengkapnya, misal: mau bikin sesi basket di Bandung tiap Jumat sore…"
                class="mt-1.5 w-full px-4 py-4 rounded-t-xl rounded-b-none bg-[#DDE4D6] border-b-2 border-[#152219]/30 outline-none text-sm font-medium placeholder:text-[#152219]/40 focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/30 transition-colors resize-y min-h-28"></textarea>
              <p v-if="errors.message" class="mt-1 text-xs font-semibold text-red-700">{{ errors.message }}</p>
            </div>
            <p v-if="submitError" class="text-xs font-semibold text-red-700"><i class="fa-solid fa-triangle-exclamation mr-1"></i>{{ submitError }}</p>
            <button type="submit" :disabled="sending"
              class="w-full h-12 rounded-full bg-[#14532D] text-white text-sm font-extrabold hover:bg-[#15803D] hover:shadow-md active:scale-95 transition-all duration-300 disabled:opacity-60 disabled:cursor-wait disabled:active:scale-100">
              <template v-if="sending"><i class="fa-solid fa-spinner fa-spin mr-2"></i>Mengirim…</template>
              <template v-else><i class="fa-solid fa-paper-plane mr-2"></i>Kirim Pesan</template>
            </button>
          </form>
        </div>
        <div v-else class="text-center py-8">
          <span class="mx-auto w-16 h-16 rounded-full bg-[#15803D] text-white grid place-items-center text-2xl">
            <i class="fa-solid fa-check"></i>
          </span>
          <h2 class="mt-4 text-xl font-extrabold">Pesan kekirim, {{ firstName }}!</h2>
          <p class="mt-2 text-sm text-[#152219]/60 max-w-sm mx-auto leading-relaxed">
            Makasih udah nulis soal “{{ form.topic }}”. Ditunggu aja, admin bales via email ke <strong>{{ form.email }}</strong> paling lambat besok sore.
          </p>
          <p v-if="demoMode" class="mt-3 text-[11px] font-semibold text-orange-700 bg-orange-100 rounded-xl px-3 py-2">
            <i class="fa-solid fa-circle-info mr-1"></i>Mode demo: pesan belum terkirim ke mana pun. Isi VITE_SUPABASE_* atau VITE_FORMSPREE_CONTACT_ID di .env untuk mengaktifkan.
          </p>
          <button @click="again"
            class="mt-5 h-11 px-7 rounded-full bg-[#14532D]/10 text-[#14532D] text-sm font-bold hover:bg-[#14532D]/15 active:scale-95 transition-all">
            Kirim pesan lain
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { config } from '../lib/config'
import { sendContactMessage } from '../lib/forms'

const form = reactive({ name: '', email: '', topic: '', message: '' })
const errors = reactive({ name: '', email: '', topic: '', message: '' })
const sent = ref(false)
const sending = ref(false)
const submitError = ref('')
const demoMode = ref(false)

const firstName = computed(() => form.name.split(' ')[0] || 'kawan')

// Nomor 08xx diubah ke format internasional 62xx biar link wa.me valid.
const waNumber = computed(() => config.whatsapp.replace(/\D/g, '').replace(/^0/, '62'))
const igHandle = computed(() => config.instagram.replace(/^@/, ''))

const channels = computed(() => [
  {
    icon: 'fa-brands fa-whatsapp',
    title: 'WhatsApp admin',
    value: `${config.whatsapp} (fast respon)`,
    href: `https://wa.me/${waNumber.value}`,
    color: '#15803D'
  },
  {
    icon: 'fa-solid fa-envelope',
    title: 'Email',
    value: config.email,
    href: `mailto:${config.email}`,
    color: '#0E7490'
  },
  {
    icon: 'fa-brands fa-instagram',
    title: 'Instagram',
    value: `@${igHandle.value} — DM aja`,
    href: `https://instagram.com/${igHandle.value}`,
    color: '#BE185D'
  }
])

async function submit() {
  errors.name = form.name.length < 3 ? 'Isi nama kamu dulu ya, minimal 3 huruf.' : ''
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email) ? '' : 'Emailnya kayaknya salah ketik, cek lagi ya.'
  errors.topic = form.topic ? '' : 'Pilih keperluannya biar langsung diterusin ke orang yang tepat.'
  errors.message = form.message.length < 10 ? 'Ceritain dikit lagi dong, minimal 10 karakter.' : ''
  if (errors.name || errors.email || errors.topic || errors.message) return
  if (sending.value) return

  submitError.value = ''
  sending.value = true
  try {
    const result = await sendContactMessage({
      name: form.name,
      email: form.email,
      topic: form.topic,
      message: form.message
    })
    if (!result.ok) {
      submitError.value = result.error
      return
    }
    demoMode.value = Boolean(result.demo)
    sent.value = true
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch {
    submitError.value = 'Pesan gagal dikirim. Cek koneksi lalu coba lagi.'
  } finally {
    sending.value = false
  }
}

function again() {
  sent.value = false
  submitError.value = ''
  demoMode.value = false
  form.name = ''; form.email = ''; form.topic = ''; form.message = ''
}
</script>
