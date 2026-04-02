<template>
  <div class="home-container">
    <h1>🌍 全球多時區開獎展示</h1>
    <div class="grid">
      <LotteryCard 
        v-for="item in lotteries" 
        :key="item.id" 
        :lottery="item" 
        @refresh="fetchNextDraw" 
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import LotteryCard from './LotteryCard.vue';

// 模擬一開始由 Server 取得的各區開獎倒數資料
// (為了方便看效果，把時間設得很短：分別是 5秒、10秒、15秒後開獎)
const lotteries = ref([
  { id: 1, title: '日本 LOTO 6', timezone: 'Asia/Tokyo', targetTimestamp: Date.now() + 5000 },
  { id: 2, title: '台灣大樂透', timezone: 'Asia/Taipei', targetTimestamp: Date.now() + 10000 },
  { id: 3, title: '紐約 Powerball', timezone: 'America/New_York', targetTimestamp: Date.now() + 15000 },
]);

// 當某個計時器歸零時會觸發此函式
const fetchNextDraw = async (id: number) => {
  console.log(`[API 請求] 正在抓取彩券 ID: ${id} 的下一期開獎資料...`);
  
  // 模擬打 API 的延遲時間 (1.5秒)
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // 模擬 API 回傳了新的 targetTimestamp (假設下一期是 60 秒後)
  const target = lotteries.value.find(l => l.id === id);
  if (target) {
    target.targetTimestamp = Date.now() + 60000;
    console.log(`[資料更新] 彩券 ID: ${id} 抓取成功，新的倒數開始！`);
  }
};
</script>

<style scoped>
.home-container { padding: 30px; }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 20px;
}
</style>