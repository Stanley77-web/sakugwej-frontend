<script setup lang="ts">
import SettingCard from "./card/SettingCard.vue";
import ThemeDialog from "./dialog/ThemeDialog.vue";
</script>
<template>
  <SettingCard
    :title="`Tema`"
    :desc="`Pilih tema yang diinginkan`"
    class="bg-white"
  >
    <div class="mt-2">
      <ThemeDialog />
    </div>
  </SettingCard>
</template>
