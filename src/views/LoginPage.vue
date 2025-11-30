<template>
  <div class="login-page">
    <!-- 背景装饰 -->
    <div class="login-bg"></div>

    <!-- 登录卡片 -->
    <div class="login-card">
      <div class="login-header">
        <img src="@/assets/logo.png" alt="天府OA系统" class="login-logo" />
        <h2>天府OA系统</h2>
        <p>高效协同 · 智慧办公</p>
      </div>

      <form class="login-form" @submit.prevent="handleSubmit">
        <!-- 用户名输入框 -->
        <div class="form-group">
          <div class="input-row">
            <label class="form-label" for="username">用户名</label>
            <input
              type="text"
              id="username"
              v-model="username"
              placeholder="请输入用户名"
              class="form-input"
              :class="{ 'input-error': isUsernameError }"
              @blur="validateUsername"
            />
          </div>
          <p class="error-tip" v-if="isUsernameError">用户名不能为空</p>
        </div>

        <!-- 密码输入框（修改后） -->
        <div class="form-group">
          <div class="input-row">
            <label class="form-label" for="password">密码</label>
            <div class="input-wrapper">
              <input
                :type="showPassword ? 'text' : 'password'"
                id="password"
                v-model="password"
                placeholder="请输入密码"
                class="form-input"
                :class="{ 'input-error': isPasswordError }"
                @blur="validatePassword"
              />
              <button
                type="button"
                class="toggle-password"
                @click="showPassword = !showPassword"
              >
                <i
                  class="iconfont"
                  :class="showPassword ? 'icon-eye' : 'icon-eye-close'"
                ></i>
              </button>
            </div>
          </div>
          <p class="error-tip" v-if="isPasswordError">密码不能为空</p>
        </div>

        <!-- 记住密码 & 忘记密码 -->
        <div class="form-footer">
          <label class="remember-me">
            <input type="checkbox" v-model="rememberMe" />
            <span>记住密码</span>
          </label>
          <a href="#" class="forgot-password">忘记密码？</a>
        </div>

        <!-- 登录按钮 -->
        <button type="submit" class="login-btn" :disabled="isLoading">
          <span v-if="!isLoading">登录</span>
          <span v-if="isLoading" class="loading-spinner"></span>
        </button>
      </form>

      <!-- 版权信息 -->
      <div class="copyright">© 2025 天府软件园 OA 管理系统 版权所有</div>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoginPage",
  data() {
    return {
      username: "", // 用户名
      password: "", // 密码
      showPassword: false, // 是否显示密码
      rememberMe: false, // 记住密码
      isUsernameError: false, // 用户名错误状态
      isPasswordError: false, // 密码错误状态
      isLoading: false, // 登录加载状态
    };
  },
  created() {
    // 从本地存储读取记住的用户名
    if (localStorage.getItem("rememberMe") === "true") {
      this.username = localStorage.getItem("username") || "";
      this.rememberMe = true;
    }
  },
  methods: {
    // 表单提交
    async handleSubmit() {
      // 表单校验
      if (!this.validateForm()) return;

      try {
        this.isLoading = true;
        // 模拟接口请求（实际项目替换为真实接口）
        const res = await this.$axios.post("/users/login/", {
          username: this.username,
          password: this.password,
        });

        // 存储Token
        localStorage.setItem("token", res.data.token);
        // 记住密码逻辑
        if (this.rememberMe) {
          localStorage.setItem("username", this.username);
          localStorage.setItem("rememberMe", "true");
        } else {
          localStorage.removeItem("username");
          localStorage.removeItem("rememberMe");
        }
        // 跳转到首页
        this.$router.push("/notice-list");
      } catch (err) {
        // 错误提示
        const errorMsg = err.response?.data?.msg || "用户名或密码错误";
        this.$message.error(errorMsg); // 假设已引入Element UI的Message组件
      } finally {
        this.isLoading = false;
      }
    },

    // 表单校验
    validateForm() {
      let isValid = true;

      // 用户名校验
      if (!this.username.trim()) {
        this.isUsernameError = true;
        isValid = false;
      } else {
        this.isUsernameError = false;
      }

      // 密码校验
      if (!this.password.trim()) {
        this.isPasswordError = true;
        isValid = false;
      } else {
        this.isPasswordError = false;
      }

      return isValid;
    },

    // 用户名失焦校验
    validateUsername() {
      this.isUsernameError = !this.username.trim();
    },

    // 密码失焦校验
    validatePassword() {
      this.isPasswordError = !this.password.trim();
    },
  },
};
</script>

<style scoped>
/* 页面整体样式 */
.login-page {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f7fa;
}

/* 背景装饰 */
.login-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #42b983 0%, #359469 100%);
  opacity: 0.05;
  z-index: 0;
}

/* 登录卡片 */
.login-card {
  width: 420px;
  padding: 40px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  z-index: 1;
}

/* 登录头部 */
.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-logo {
  width: 80px;
  height: 80px;
  margin: 0 auto 16px;
}

.login-header h2 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.login-header p {
  font-size: 14px;
  color: #6b7280;
}

/* 表单样式 */
.login-form {
  width: 100%;
}

.form-group {
  margin-bottom: 24px;
}

.input-row {
  display: flex;
  align-items: center;
  gap: 16px;
}

.form-label {
  display: block;
  width: 80px;
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
}

.input-wrapper {
  position: relative;
  width: 220px;
}

.form-input {
  width: 220px;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 14px;
  color: #1f2937;
  transition: border-color 0.4s;
}

.form-input:focus {
  outline: none;
  border-color: #42b983;
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
}

.input-error {
  border-color: #ef4444;
}

/* 图标样式 */
.iconfont {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 18px;
  color: #6b7280;
}

.toggle-password {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  cursor: pointer;
}

/* 错误提示 */
.error-tip {
  margin-top: 6px;
  font-size: 12px;
  color: #ef4444;
}

/* 表单底部 */
.form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.remember-me {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #6b7280;
  cursor: pointer;
}

.remember-me input {
  width: 16px;
  height: 16px;
  margin-right: 8px;
  accent-color: #42b983;
}

.forgot-password {
  font-size: 14px;
  color: #42b983;
  text-decoration: none;
  transition: color 0.3s;
}

.forgot-password:hover {
  color: #359469;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  height: 48px;
  background-color: #42b983;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
}

.login-btn:hover {
  background-color: #359469;
}

.login-btn:disabled {
  background-color: #a3e6c6;
  cursor: not-allowed;
}

/* 加载动画 */
.loading-spinner {
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* 版权信息 */
.copyright {
  margin-top: 30px;
  text-align: center;
  font-size: 12px;
  color: #9ca3af;
}
</style>
