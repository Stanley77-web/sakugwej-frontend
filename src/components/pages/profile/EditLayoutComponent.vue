<script setup lang="ts">
import SettingCard from "./card/SettingCard.vue";
import EditGraphDialog from "./dialog/EditGraphDialog.vue";
import EditPrioritasDialog from "./dialog/EditPrioritasDialog.vue";
</script>

<template>
  <SettingCard :title="`Kustomisasi Tampilan Home`" class="bg-white">
    <div class="flex flex-col space-y-4">
      <div class="flex-1 pr-2">
        <p>Ubah prioritas rekening</p>
        <EditPrioritasDialog />
      </div>
      <div class="flex-1 border-t border-gray-400 pt-4">
        <p>Ubah layout graf home</p>
        <EditGraphDialog />
      </div>
    </div>
  </SettingCard>
</template>
