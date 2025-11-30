<template>
  <div id="app">
    <!-- 路由出口：所有页面都会在这里渲染 -->
    <router-view />
  </div>
</template>

<script>
// // Vue 2 写法
// export default {
//   name: 'App'
// }

export default {
  name: "App",
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 20px;
}
</style>
