<template>
  <div class="main-layout">
    <!-- PC 版橫式導覽列 -->
    <nav class="navbar-pc">
      <NuxtLink to="/">首頁 (開獎倒數)</NuxtLink>
      <NuxtLink to="/history">歷史紀錄</NuxtLink>
      <NuxtLink to="/about">關於我們</NuxtLink>
    </nav>

    <!-- 漢堡選單按鈕 -->
    <button class="hamburger-btn" @click="toggleMenu" :class="{ 'is-active': isOpen }">
      <span class="line"></span>
      <span class="line"></span>
      <span class="line"></span>
    </button>

    <!-- 遮罩層 (點擊可關閉選單) -->
    <div class="overlay" v-if="isOpen" @click="closeMenu"></div>

    <!-- 側邊全域導覽列 -->
    <nav class="side-navbar" :class="{ 'is-open': isOpen }">
      <div class="menu-header">
        <h2>選單</h2>
        <button class="close-btn" @click="closeMenu">✕</button>
      </div>
      <div class="menu-links">
        <NuxtLink to="/" @click="closeMenu">首頁 (開獎倒數)</NuxtLink>
        <NuxtLink to="/history" @click="closeMenu">歷史紀錄</NuxtLink>
        <NuxtLink to="/about" @click="closeMenu">關於我們</NuxtLink>
      </div>
    </nav>

    <!-- 這裡的 slot 會用來渲染各個頁面 (NuxtPage) 的內容 -->
    <slot />
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 控制選單是否開啟的狀態
const isOpen = ref(false)

// 切換選單狀態
const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

// 關閉選單 (點擊連結或遮罩時觸發)
const closeMenu = () => {
  isOpen.value = false
}
</script>

<style lang="scss" scoped>
.main-layout {
  font-family: sans-serif;
}

/* PC 版導覽列樣式 (預設隱藏) */
.navbar-pc {
  display: none;
  background: #2c3e50;
  padding: 16px 30px;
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

/* RWD 判斷：當螢幕寬度大於 768px 時 (PC 畫面) */
@media (min-width: 769px) {
  .navbar-pc { display: flex; }
  .hamburger-btn, .overlay, .side-navbar { display: none !important; }
}

/* 漢堡按鈕樣式 */
.hamburger-btn {
  position: fixed;
  top: 15px;
  right: 15px;
  z-index: 1001;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 30px;
  height: 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;

  .line {
    width: 100%;
    height: 3px;
    background-color: #2c3e50; /* 配合您原本的深色風格 */
    border-radius: 10px;
    transition: all 0.3s linear;
    transform-origin: 1px;
  }
  &.is-active{
    .line {
      background: transparent ;
    }
  }
  /* 當選單開啟時變成 X */
  &.is-active .line:nth-child(1) { transform: rotate(45deg); }
  &.is-active .line:nth-child(2) { opacity: 0; }
  &.is-active .line:nth-child(3) { transform: rotate(-45deg); }
}

/* 半透明遮罩 */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

/* 側滑選單樣式 */
.side-navbar {
  position: fixed;
  top: 0;
  right: -250px;
  width: 250px;
  height: 100vh;
  background-color: #2c3e50; /* 保留您原本的背景色 */
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
  transition: right 0.3s ease-in-out;
  z-index: 1000;
  display: flex;
  flex-direction: column;

  &.is-open {
    right: 0;
  }

  .menu-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 20px;
    border-bottom: 1px solid #34495e;

    h2 {
      margin: 0;
      font-size: 18px;
      color: white;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      color: white;
    }
  }

  .menu-links {
    display: flex;
    flex-direction: column;
  
    a {
      padding: 15px 20px;
      color: white;
      text-decoration: none;
      font-weight: bold;
      border-bottom: 1px solid #34495e;
      
      /* NuxtLink 啟動時會自動加上 router-link-exact-active 類別 */
      &.router-link-exact-active {
        color: #42b983;
        background-color: #1a252f;
      }
    }
  }
}
</style>