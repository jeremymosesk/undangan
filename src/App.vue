<script setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'

// Future wedding date used by the countdown timer.
const weddingDate = new Date('2027-02-14T08:00:00+07:00')
const now = ref(new Date())
let timerId

// Placeholder endpoint for Google Apps Script / Google Sheets integration.
const googleScriptEndpoint = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'

const form = reactive({
  name: '',
  guests: 1,
  attendance: 'yes',
  message: '',
})

const isSubmitting = ref(false)
const submitStatus = ref('')

// Calculate countdown values safely (never below zero).
const countdown = computed(() => {
  const diff = weddingDate.getTime() - now.value.getTime()

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  return { days, hours, minutes, seconds }
})

const pad = (value) => String(value).padStart(2, '0')

const handleSubmit = async () => {
  isSubmitting.value = true
  submitStatus.value = ''

  try {
    const response = await fetch(googleScriptEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form),
    })

    if (!response.ok) {
      throw new Error('Failed to submit RSVP')
    }

    submitStatus.value = 'Terima kasih! Konfirmasi kehadiran Anda sudah terkirim.'
    form.name = ''
    form.guests = 1
    form.attendance = 'yes'
    form.message = ''
  } catch {
    submitStatus.value =
      'Form siap dipakai, tetapi endpoint masih placeholder. Ganti URL Google Apps Script agar pengiriman berhasil.'
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  timerId = window.setInterval(() => {
    now.value = new Date()
  }, 1000)
})

onUnmounted(() => {
  window.clearInterval(timerId)
})
</script>

<template>
  <main class="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
    <!-- Hero Section -->
    <section
      class="overflow-hidden rounded-3xl bg-gradient-to-br from-rose-100 via-white to-pink-100 p-6 text-center shadow-sm sm:p-10"
    >
      <p class="text-sm uppercase tracking-[0.25em] text-rose-500">The Wedding of</p>
      <h1 class="mt-3 text-4xl font-semibold text-rose-900 sm:text-5xl">Alya & Rangga</h1>
      <p class="mt-3 text-base text-rose-700 sm:text-lg">Minggu, 14 Februari 2027</p>
      <p class="mx-auto mt-4 max-w-xl text-sm text-rose-600 sm:text-base">
        Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu di
        hari bahagia kami.
      </p>
    </section>

    <!-- Couple Profile -->
    <section class="mt-8 rounded-3xl bg-white p-6 shadow-sm sm:mt-10 sm:p-8">
      <h2 class="text-center text-2xl font-semibold text-rose-900">Mempelai</h2>
      <div class="mt-6 grid gap-5 md:grid-cols-2">
        <article class="rounded-2xl border border-rose-100 bg-rose-50 p-5 text-center">
          <img
            src="/placeholder-bride.svg"
            alt="Placeholder foto mempelai wanita"
            class="mx-auto h-32 w-32 rounded-full object-cover"
            loading="lazy"
          />
          <h3 class="mt-4 text-xl font-semibold text-rose-900">Alya Putri</h3>
          <p class="mt-2 text-sm text-rose-700">Putri pertama dari Bapak Lorem & Ibu Ipsum.</p>
        </article>
        <article class="rounded-2xl border border-rose-100 bg-rose-50 p-5 text-center">
          <img
            src="/placeholder-groom.svg"
            alt="Placeholder foto mempelai pria"
            class="mx-auto h-32 w-32 rounded-full object-cover"
            loading="lazy"
          />
          <h3 class="mt-4 text-xl font-semibold text-rose-900">Rangga Pratama</h3>
          <p class="mt-2 text-sm text-rose-700">Putra pertama dari Bapak Dolor & Ibu Sit Amet.</p>
        </article>
      </div>
    </section>

    <!-- Event Details + Map -->
    <section class="mt-8 rounded-3xl bg-white p-6 shadow-sm sm:mt-10 sm:p-8">
      <h2 class="text-center text-2xl font-semibold text-rose-900">Detail Acara</h2>
      <div class="mt-6 grid gap-4 md:grid-cols-2">
        <article class="rounded-2xl border border-rose-100 p-5">
          <h3 class="text-lg font-semibold text-rose-900">Akad Nikah</h3>
          <p class="mt-2 text-sm text-rose-700">Minggu, 14 Februari 2027</p>
          <p class="mt-1 text-sm text-rose-700">08.00 WIB</p>
          <p class="mt-1 text-sm text-rose-700">Masjid Al-Ikhlas, Jakarta</p>
        </article>
        <article class="rounded-2xl border border-rose-100 p-5">
          <h3 class="text-lg font-semibold text-rose-900">Resepsi</h3>
          <p class="mt-2 text-sm text-rose-700">Minggu, 14 Februari 2027</p>
          <p class="mt-1 text-sm text-rose-700">11.00 - 14.00 WIB</p>
          <p class="mt-1 text-sm text-rose-700">Gedung Serbaguna Melati, Jakarta</p>
        </article>
      </div>
      <div class="mt-6 overflow-hidden rounded-2xl border border-rose-100">
        <iframe
          title="Peta lokasi acara"
          class="h-64 w-full"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=Monas%20Jakarta&output=embed"
        ></iframe>
      </div>
    </section>

    <!-- Countdown Timer -->
    <section class="mt-8 rounded-3xl bg-rose-900 p-6 text-white shadow-sm sm:mt-10 sm:p-8">
      <h2 class="text-center text-2xl font-semibold">Hitung Mundur Menuju Hari Bahagia</h2>
      <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div class="rounded-2xl bg-white/10 p-4 text-center">
          <p class="text-2xl font-semibold">{{ countdown.days }}</p>
          <p class="text-xs uppercase tracking-widest text-rose-100">Hari</p>
        </div>
        <div class="rounded-2xl bg-white/10 p-4 text-center">
          <p class="text-2xl font-semibold">{{ pad(countdown.hours) }}</p>
          <p class="text-xs uppercase tracking-widest text-rose-100">Jam</p>
        </div>
        <div class="rounded-2xl bg-white/10 p-4 text-center">
          <p class="text-2xl font-semibold">{{ pad(countdown.minutes) }}</p>
          <p class="text-xs uppercase tracking-widest text-rose-100">Menit</p>
        </div>
        <div class="rounded-2xl bg-white/10 p-4 text-center">
          <p class="text-2xl font-semibold">{{ pad(countdown.seconds) }}</p>
          <p class="text-xs uppercase tracking-widest text-rose-100">Detik</p>
        </div>
      </div>
    </section>

    <!-- RSVP & Guestbook -->
    <section class="mt-8 rounded-3xl bg-white p-6 shadow-sm sm:mt-10 sm:p-8">
      <h2 class="text-center text-2xl font-semibold text-rose-900">RSVP & Guestbook</h2>
      <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">
        <label class="block">
          <span class="mb-2 block text-sm font-medium text-rose-900">Nama</span>
          <input
            v-model="form.name"
            type="text"
            required
            class="w-full rounded-xl border border-rose-200 px-4 py-3 text-sm outline-none ring-rose-300 transition focus:ring"
            placeholder="Masukkan nama Anda"
          />
        </label>

        <label class="block">
          <span class="mb-2 block text-sm font-medium text-rose-900">Jumlah Tamu</span>
          <input
            v-model.number="form.guests"
            type="number"
            min="1"
            required
            class="w-full rounded-xl border border-rose-200 px-4 py-3 text-sm outline-none ring-rose-300 transition focus:ring"
          />
        </label>

        <label class="block">
          <span class="mb-2 block text-sm font-medium text-rose-900">Kehadiran</span>
          <select
            v-model="form.attendance"
            class="w-full rounded-xl border border-rose-200 px-4 py-3 text-sm outline-none ring-rose-300 transition focus:ring"
          >
            <option value="yes">Hadir</option>
            <option value="no">Tidak hadir</option>
          </select>
        </label>

        <label class="block">
          <span class="mb-2 block text-sm font-medium text-rose-900">Pesan & Doa</span>
          <textarea
            v-model="form.message"
            rows="4"
            class="w-full rounded-xl border border-rose-200 px-4 py-3 text-sm outline-none ring-rose-300 transition focus:ring"
            placeholder="Tulis ucapan Anda"
          ></textarea>
        </label>

        <button
          type="submit"
          :disabled="isSubmitting"
          class="w-full rounded-xl bg-rose-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {{ isSubmitting ? 'Mengirim...' : 'Kirim RSVP' }}
        </button>

        <p v-if="submitStatus" class="text-center text-sm text-rose-700">{{ submitStatus }}</p>
      </form>
      <p class="mt-4 text-center text-xs text-rose-500">
        Ganti variabel <code>googleScriptEndpoint</code> dengan URL Google Apps Script Anda untuk menghubungkan ke
        Google Sheets.
      </p>
    </section>
  </main>
</template>
