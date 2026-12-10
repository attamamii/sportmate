<template>
  <div class="shell pb-20 pt-12 sm:pt-16">
    <div class="max-w-2xl">
      <p class="eyebrow">Kontak</p>
      <h1 class="display mt-3 text-4xl sm:text-6xl">Mau nanya atau usul sesi baru?</h1>
      <p class="mt-4 text-sm leading-relaxed text-ink-dim">
        Chat aja, biasanya dibales di hari yang sama (kecuali lagi pada main, ya sabar dikit).
      </p>
    </div>

    <div class="mt-10 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
      <div class="space-y-3">
        <a
          v-for="c in channels"
          :key="c.title"
          :href="c.href"
          class="group flex items-center gap-4 rounded-lg border border-line bg-abyss-2 p-5 transition-all duration-300 hover:border-mint/50 active:scale-[0.99]"
        >
          <span class="grid h-12 w-12 shrink-0 place-items-center rounded-lg text-lg text-abyss" :style="{ background: c.color }">
            <i :class="c.icon" aria-hidden="true"></i>
          </span>
          <span class="min-w-0">
            <span class="block text-sm font-bold">{{ c.title }}</span>
            <span class="block truncate text-[13px] text-ink-dim">{{ c.value }}</span>
          </span>
          <i class="fa-solid fa-arrow-up-right ml-auto text-ink-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint" aria-hidden="true"></i>
        </a>

        <div class="rounded-lg border border-line bg-abyss-2 p-6">
          <p class="text-sm font-bold"><i class="fa-solid fa-clock mr-2 text-mint" aria-hidden="true"></i>Jam respon admin</p>
          <p class="mt-2 text-[13px] leading-relaxed text-ink-dim">Senin–Sabtu, 09.00–21.00. Minggu slow respon karena ikut gowes.</p>
        </div>

        <div class="rounded-lg border border-mint/25 bg-mint/5 p-6">
          <p class="text-sm font-bold text-mint"><i class="fa-solid fa-lightbulb mr-2" aria-hidden="true"></i>Mau bikin sesi sendiri?</p>
          <p class="mt-2 text-[13px] leading-relaxed text-ink-dim">Tulis olahraga, lokasi, dan jadwalnya. Tim kami bantuin nyiapin halamannya dalam 1–2 hari.</p>
        </div>
      </div>

      <div class="rounded-lg border border-line bg-abyss-2 p-6 sm:p-8">
        <div v-if="!sent">
          <h2 class="text-xl font-extrabold">Kirim pesan</h2>
          <p class="mt-1 text-[13px] text-ink-dim">Mau nanya jadwal, usul sesi baru, atau sekadar say hi — bebas.</p>

          <form @submit.prevent="submit" class="mt-6 space-y-4" novalidate>
            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label for="ct-name" class="text-sm font-semibold">Nama</label>
                <input
                  id="ct-name" v-model.trim="form.name" type="text" placeholder="Nama kamu"
                  autocomplete="name"
                  :aria-invalid="Boolean(errors.name)"
                  :aria-describedby="errors.name ? 'ct-name-error' : undefined"
                  class="mt-1.5 h-12 w-full rounded-lg border border-line bg-abyss px-4 text-sm font-medium text-ink outline-none transition-colors placeholder:text-ink-dim/75 focus:border-mint focus:ring-2 focus:ring-mint/20"
                />
                <p v-if="errors.name" id="ct-name-error" class="mt-1.5 text-xs font-semibold text-orange-300">{{ errors.name }}</p>
              </div>
              <div>
                <label for="ct-email" class="text-sm font-semibold">Email</label>
                <input
                  id="ct-email" v-model.trim="form.email" type="email" placeholder="nama@email.com"
                  autocomplete="email"
                  :aria-invalid="Boolean(errors.email)"
                  :aria-describedby="errors.email ? 'ct-email-error' : undefined"
                  class="mt-1.5 h-12 w-full rounded-lg border border-line bg-abyss px-4 text-sm font-medium text-ink outline-none transition-colors placeholder:text-ink-dim/75 focus:border-mint focus:ring-2 focus:ring-mint/20"
                />
                <p v-if="errors.email" id="ct-email-error" class="mt-1.5 text-xs font-semibold text-orange-300">{{ errors.email }}</p>
              </div>
            </div>

            <div>
              <label for="ct-topic" class="text-sm font-semibold">Keperluan</label>
              <select
                id="ct-topic" v-model="form.topic"
                :aria-invalid="Boolean(errors.topic)"
                :aria-describedby="errors.topic ? 'ct-topic-error' : undefined"
                class="mt-1.5 h-12 w-full rounded-lg border border-line bg-abyss px-4 text-sm font-medium text-ink outline-none transition-colors focus:border-mint [&>option]:bg-abyss-2"
              >
                <option value="">— pilih salah satu —</option>
                <option>Nanya jadwal / slot sesi</option>
                <option>Usul bikin sesi baru</option>
                <option>Kendala pendaftaran</option>
                <option>Kerja sama / sewa lapangan</option>
                <option>Lainnya</option>
              </select>
              <p v-if="errors.topic" id="ct-topic-error" class="mt-1.5 text-xs font-semibold text-orange-300">{{ errors.topic }}</p>
            </div>

            <div>
              <label for="ct-msg" class="text-sm font-semibold">Pesan</label>
              <textarea
                id="ct-msg" v-model.trim="form.message" rows="5" placeholder="Ceritain aja selengkapnya, misal: mau bikin sesi basket di Bandung tiap Jumat sore…"
                :aria-invalid="Boolean(errors.message)"
                :aria-describedby="errors.message ? 'ct-msg-error' : undefined"
                class="mt-1.5 min-h-32 w-full resize-y rounded-lg border border-line bg-abyss px-4 py-3 text-sm font-medium text-ink outline-none transition-colors placeholder:text-ink-dim/75 focus:border-mint focus:ring-2 focus:ring-mint/20"
              ></textarea>
              <p v-if="errors.message" id="ct-msg-error" class="mt-1.5 text-xs font-semibold text-orange-300">{{ errors.message }}</p>
            </div>

            <p v-if="submitError" role="alert" class="text-xs font-semibold text-orange-300"><i class="fa-solid fa-triangle-exclamation mr-1" aria-hidden="true"></i>{{ submitError }}</p>

            <button
              type="submit"
              :disabled="sending"
              class="btn-primary w-full disabled:cursor-wait disabled:opacity-60 disabled:active:scale-100"
            >
              <template v-if="sending"><i class="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true"></i>Mengirim…</template>
              <template v-else><i class="fa-solid fa-paper-plane mr-2" aria-hidden="true"></i>Kirim Pesan</template>
            </button>
          </form>
        </div>

        <div v-else class="py-10 text-center">
          <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint text-2xl text-abyss">
            <i class="fa-solid fa-check" aria-hidden="true"></i>
          </span>
          <h2 class="mt-5 text-xl font-extrabold">Pesan kekirim, {{ firstName }}!</h2>
          <p class="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-dim">
            Makasih udah nulis soal “{{ form.topic }}”. Ditunggu aja, admin bales via email ke <strong class="text-ink">{{ form.email }}</strong> paling lambat besok sore.
          </p>
          <p v-if="demoMode" class="mt-3 rounded-lg border border-orange-400/30 bg-orange-400/10 px-3 py-2 text-[11px] font-semibold text-orange-200">
            <i class="fa-solid fa-circle-info mr-1" aria-hidden="true"></i>Mode demo: pesan belum terkirim ke mana pun. Isi VITE_SUPABASE_* atau VITE_FORMSPREE_CONTACT_ID di .env untuk mengaktifkan.
          </p>
          <button @click="again" class="btn-ghost mt-6">Kirim pesan lain</button>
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
    color: '#3fe0c5'
  },
  {
    icon: 'fa-solid fa-envelope',
    title: 'Email',
    value: config.email,
    href: `mailto:${config.email}`,
    color: '#b9f8ec'
  },
  {
    icon: 'fa-brands fa-instagram',
    title: 'Instagram',
    value: `@${igHandle.value} — DM aja`,
    href: `https://instagram.com/${igHandle.value}`,
    color: '#9dc3bb'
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
