<template>
  <div class="about-container">
    <h1>關於我們</h1>
    <p>這是一個高效能的全球開獎倒數計時器示範專案。</p>
    <p>透過 Vue 3 (Composition API) 與 TypeScript 開發，採用單一全域時間源 (Single Source of Truth) 來更新畫面上所有的計時器，有效降低瀏覽器效能消耗。</p>
  </div>
</template>

<script setup lang="ts">
// 關於我們頁面元件
</script>

<style lang="scss" scoped>
.about-container {
  padding: 30px;
  
  h1 {
    color: #2c3e50;
  }
  p {
    line-height: 1.6;
    color: #555;
  }
}
</style>