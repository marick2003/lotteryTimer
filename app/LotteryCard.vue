<template>
  <div class="card">
    <h2>{{ lottery.title }}</h2>
    <p class="timezone">時區: {{ lottery.timezone }}</p>
    
    <div v-if="remaining > 0" class="timer">
      倒數: <strong>{{ formattedTime }}</strong>
    </div>
    <div v-else class="loading">
      開獎中 / 資料更新中...
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';
import { useGlobalTime } from './useGlobalTime';

const props = defineProps<{
  lottery: { id: number; title: string; timezone: string; targetTimestamp: number }
}>();

const emit = defineEmits(['refresh']);
const { now } = useGlobalTime();

// 計算剩餘毫秒數 (最低為 0)
const remaining = computed(() => {
  const diff = props.lottery.targetTimestamp - now.value;
  return diff > 0 ? diff : 0;
});

// 監聽剩餘時間：當從有時間變成 0 的那一瞬間，觸發重新抓取 API
watch(remaining, (newVal, oldVal) => {
  if (newVal === 0 && oldVal > 0) {
    emit('refresh', props.lottery.id);
  }
});

// 格式化顯示時間
const formattedTime = computed(() => {
  const totalSeconds = Math.floor(remaining.value / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
});
</script>

<style scoped>
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  background: #fff;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}
.timezone { color: #666; font-size: 0.9em; }
.timer { color: #e74c3c; font-size: 1.2em; margin-top: 10px; }
.loading { color: #f39c12; font-weight: bold; margin-top: 10px; animation: pulse 1s infinite alternate; }
@keyframes pulse { from { opacity: 1; } to { opacity: 0.5; } }
</style>