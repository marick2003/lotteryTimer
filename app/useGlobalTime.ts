import { ref, onMounted, onUnmounted } from 'vue';

// 放置在全域作用域，所有元件共用同一個狀態
const now = ref(Date.now());
let timer: NodeJS.Timeout | null = null;
let subscribers = 0;

export const useGlobalTime = () => {
  onMounted(() => {
    if (subscribers === 0) {
      // 第一個元件掛載時啟動計時器
      timer = setInterval(() => {
        now.value = Date.now();
      }, 1000);
    }
    subscribers++;
  });

  onUnmounted(() => {
    subscribers--;
    if (subscribers === 0 && timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  });

  return { now };
};