<script setup lang="ts">
import { WhatsAppIcon } from "vue3-simple-icons"

import { whatsappUrl } from "@/utils/whatsapp"

const href = whatsappUrl()
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="fixed right-6 bottom-6 z-50 flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_6px_20px_rgba(37,211,102,0.4)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-10 sm:bottom-10 sm:size-16"
    aria-label="Pesan lewat WhatsApp"
    title="Pesan lewat WhatsApp"
  >
    <WhatsAppIcon class="size-7 sm:size-8" />
  </a>
</template>
