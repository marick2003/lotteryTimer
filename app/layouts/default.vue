<template>
  <div class="main-layout">
    <!-- 全域導覽列 -->
    <nav class="navbar">
      <NuxtLink to="/">首頁 (開獎倒數)</NuxtLink>
      <NuxtLink to="/history">歷史紀錄</NuxtLink>
      <NuxtLink to="/about">關於我們</NuxtLink>
    </nav>

    <!-- 這裡的 slot 會用來渲染各個頁面 (NuxtPage) 的內容 -->
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.main-layout {
  font-family: sans-serif;
}

.navbar {
  background: #2c3e50;
  padding: 16px 30px;
  display: flex;
  gap: 20px;
  
  a {
    color: white;
    text-decoration: none;
    font-weight: bold;
    
    /* NuxtLink 啟動時會自動加上 router-link-exact-active 類別 */
    &.router-link-exact-active {
      color: #42b983;
    }
  }
}
</style>