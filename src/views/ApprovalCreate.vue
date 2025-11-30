<template>
  <div class="approval-page">
    <!-- 面包屑导航（明确当前位置） -->
    <div class="breadcrumb">
      <span>首页</span>
      <i class="iconfont icon-arrow-right"></i>
      <span>审批管理</span>
      <i class="iconfont icon-arrow-right"></i>
      <span>创建审批单</span>
    </div>

    <!-- 页面标题 -->
    <h2 class="page-title">创建审批单</h2>

    <!-- 表单卡片（提升视觉层次） -->
    <div class="approval-card">
      <form class="approval-form" @submit.prevent="handleSubmit">
        <!-- 审批类型选择 -->
        <div class="form-group">
          <label class="form-label" for="approvalType">审批类型</label>
          <select
            id="approvalType"
            v-model="selectedType"
            class="form-control"
            :class="{ 'input-error': isTypeError }"
            @blur="validateType"
          >
            <option value="">请选择审批类型</option>
            <option
              v-for="type in approvalTypes"
              :key="type.id"
              :value="type.value"
            >
              {{ type.label }}
            </option>
          </select>
          <p class="error-tip" v-if="isTypeError">请选择审批类型</p>
        </div>

        <!-- 申请部门选择 -->
        <div class="form-group">
          <label class="form-label" for="dept">申请部门</label>
          <select
            id="dept"
            v-model="selectedDept"
            class="form-control"
            :class="{ 'input-error': isDeptError }"
            @blur="validateDept"
          >
            <option value="">请选择部门</option>
            <option v-for="dept in deptList" :key="dept.id" :value="dept.id">
              {{ dept.name }}
            </option>
          </select>
          <p class="error-tip" v-if="isDeptError">请选择申请部门</p>
        </div>

        <!-- 审批事由（动态适配类型） -->
        <div class="form-group">
          <label class="form-label" for="reason">审批事由</label>
          <textarea
            id="reason"
            v-model="reason"
            class="form-control form-textarea"
            :class="{ 'input-error': isReasonError }"
            placeholder="请输入审批事由（如：请假3天/采购办公电脑）"
            @blur="validateReason"
          ></textarea>
          <p class="error-tip" v-if="isReasonError">请填写审批事由</p>
        </div>

        <!-- 附件上传（美化样式+模拟文件列表） -->
        <div class="form-group">
          <label class="form-label">附件上传</label>
          <div class="upload-area">
            <!-- 上传按钮 -->
            <label class="upload-btn">
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.jpg,.png"
                @change="handleFileUpload"
              />
              <i class="iconfont icon-upload"></i> 选择文件
            </label>
            <!-- 已上传文件列表 -->
            <div class="file-list" v-if="selectedFiles.length > 0">
              <div
                class="file-item"
                v-for="(file, idx) in selectedFiles"
                :key="idx"
              >
                <span>{{ file.name }}</span>
                <button
                  type="button"
                  class="file-remove"
                  @click="removeFile(idx)"
                >
                  <i class="iconfont icon-close"></i>
                </button>
              </div>
            </div>
            <p class="upload-tip">支持PDF、Word、图片格式，最多上传3个文件</p>
          </div>
        </div>

        <!-- 提交按钮区 -->
        <div class="btn-group">
          <button type="submit" class="submit-btn" :disabled="isLoading">
            <span v-if="!isLoading">提交审批</span>
            <span v-if="isLoading" class="loading-spinner"></span>
          </button>
          <button
            type="button"
            class="cancel-btn"
            @click="$router.push('/notice-list')"
          >
            取消
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "CreateApproval",
  data() {
    return {
      // 模拟审批类型
      approvalTypes: [
        { id: 1, label: "请假审批", value: "leave" },
        { id: 2, label: "报销审批", value: "reimbursement" },
        { id: 3, label: "采购审批", value: "purchase" },
        { id: 4, label: "其他审批", value: "other" },
      ],
      // 模拟部门
      deptList: [
        { id: 1, name: "行政部" },
        { id: 2, name: "技术部" },
        { id: 3, name: "人事部" },
        { id: 4, name: "财务部" },
      ],
      selectedType: "", // 选中的审批类型
      selectedDept: "", // 选中的部门
      reason: "", // 审批事由
      selectedFiles: [], // 已上传的文件（模拟）
      isTypeError: false, // 审批类型错误状态
      isDeptError: false, // 部门错误状态
      isReasonError: false, // 事由错误状态
      isLoading: false, // 提交加载状态
    };
  },
  methods: {
    // 校验审批类型
    validateType() {
      this.isTypeError = !this.selectedType;
    },
    // 校验部门
    validateDept() {
      this.isDeptError = !this.selectedDept;
    },
    // 校验事由
    validateReason() {
      this.isReasonError = !this.reason.trim();
    },
    // 处理文件上传（模拟）
    handleFileUpload(e) {
      const files = Array.from(e.target.files);
      // 限制最多上传3个文件
      if (this.selectedFiles.length + files.length > 3) {
        alert("最多只能上传3个文件");
        return;
      }
      this.selectedFiles = [...this.selectedFiles, ...files];
    },
    // 移除已上传文件
    removeFile(idx) {
      this.selectedFiles.splice(idx, 1);
    },
    // 提交审批
    async handleSubmit() {
      // 先执行全量校验
      this.validateType();
      this.validateDept();
      this.validateReason();

      // 有错误则终止提交
      if (this.isTypeError || this.isDeptError || this.isReasonError) {
        return;
      }

      try {
        this.isLoading = true;
        // 模拟接口请求（实际替换为后端接口）
        await new Promise((resolve) => setTimeout(resolve, 1000));
        alert("审批单提交成功！");
        this.$router.push("/notice-list");
      } catch (err) {
        alert("提交失败：" + (err.message || "系统异常"));
      } finally {
        this.isLoading = false;
      }
    },
  },
};
</script>

<style scoped>
.approval-page {
  width: 80%;
  margin: 30px auto;
  padding: 0 20px;
}

/* 面包屑导航 */
.breadcrumb {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.breadcrumb .iconfont {
  font-size: 12px;
}

/* 页面标题 */
.page-title {
  color: #1f2937;
  font-weight: 600;
  margin-bottom: 20px;
}

/* 表单卡片 */
.approval-card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  padding: 30px;
}

/* 表单样式 */
.approval-form {
  width: 100%;
}

.form-group {
  margin-bottom: 25px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 8px;
}

.form-control {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-control:focus {
  outline: none;
  border-color: #42b983;
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
}

/* 错误状态 */
.input-error {
  border-color: #ef4444;
}

.error-tip {
  font-size: 12px;
  color: #ef4444;
  margin-top: 6px;
}

/* 文本域样式 */
.form-textarea {
  min-height: 120px;
  resize: vertical;
  padding: 12px;
  height: auto;
}

/* 附件上传区域 */
.upload-area {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.upload-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 8px 16px;
  background-color: #f5f7fa;
  border: 1px dashed #ddd;
  border-radius: 4px;
  cursor: pointer;
  color: #666;
  transition: background-color 0.3s;
}

.upload-btn:hover {
  background-color: #e9ecef;
}

.upload-btn input {
  display: none;
}

/* 已上传文件列表 */
.file-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 5px;
}

.file-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background-color: #f5f7fa;
  border-radius: 4px;
  font-size: 13px;
}

.file-remove {
  background: transparent;
  border: none;
  color: #999;
  cursor: pointer;
}

.upload-tip {
  font-size: 12px;
  color: #666;
}

/* 按钮组 */
.btn-group {
  display: flex;
  gap: 15px;
  margin-top: 10px;
}

.submit-btn,
.cancel-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.submit-btn {
  background-color: #42b983;
  color: #fff;
}

.submit-btn:hover {
  background-color: #359469;
}

.submit-btn:disabled {
  background-color: #a3e6c6;
  cursor: not-allowed;
}

.cancel-btn {
  background-color: #f5f7fa;
  color: #666;
}

.cancel-btn:hover {
  background-color: #e9ecef;
}

/* 加载动画 */
.loading-spinner {
  display: inline-block;
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
