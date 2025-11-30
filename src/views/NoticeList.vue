<template>
  <div class="notice-container">
    <!-- 顶部标题+操作区 -->
    <div class="page-header">
      <h2>公告管理</h2>
      <div class="header-actions">
        <div class="search-box">
          <input
            type="text"
            v-model="searchKeyword"
            placeholder="搜索公告标题..."
            @keyup.enter="handleSearch"
          />
          <button class="search-btn" @click="handleSearch">搜索</button>
        </div>
        <div class="btn-group">
          <button class="create-btn" @click="$router.push('/approval-create')">
            <i class="iconfont icon-plus"></i> 创建审批单
          </button>
          <button class="dept-btn" @click="$router.push('/department-list')">
            <i class="iconfont icon-department"></i> 查看部门列表
          </button>
        </div>
      </div>
    </div>

    <!-- 公告表格 -->
    <div class="table-card">
      <table class="notice-table">
        <thead>
          <tr>
            <th width="5%">序号</th>
            <th>公告标题</th>
            <th width="20%">发布时间</th>
            <th width="15%">发布人</th>
          </tr>
        </thead>
        <tbody>
          <!-- 过滤后的数据渲染 -->
          <tr v-for="(item, index) in filteredNoticeList" :key="item.id">
            <td>{{ (currentPage - 1) * pageSize + index + 1 }}</td>
            <td class="title-cell" @click="viewNoticeDetail(item)">
              {{ item.title }}
            </td>
            <td>{{ item.time }}</td>
            <td>{{ item.publisher }}</td>
          </tr>
          <!-- 空数据状态 -->
          <tr v-if="filteredNoticeList.length === 0">
            <td colspan="4" class="empty-cell">暂无公告数据</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 分页组件 -->
    <div class="pagination">
      <button
        class="page-btn"
        @click="currentPage--"
        :disabled="currentPage === 1"
      >
        上一页
      </button>
      <span class="page-info">
        第 {{ currentPage }} 页 / 共 {{ totalPages }} 页
      </span>
      <button
        class="page-btn"
        @click="currentPage++"
        :disabled="currentPage === totalPages"
      >
        下一页
      </button>
      <select
        v-model="pageSize"
        class="page-size-select"
        @change="handlePageSizeChange"
      >
        <option value="6">6条/页</option>
        <!-- <option value="10">10条/页</option>
        <option value="20">20条/页</option> -->
      </select>
    </div>
  </div>
</template>

<script>
export default {
  name: "NoticeList",
  data() {
    return {
      // 原始公告数据
      noticeList: [
        {
          id: 1,
          title: "国庆放假通知",
          time: "2025-10-01",
          publisher: "行政部",
          pageSize: 6,
        },
        {
          id: 2,
          title: "OA系统使用指南",
          time: "2025-09-15",
          publisher: "技术部",
        },
        {
          id: 3,
          title: "月度会议安排",
          time: "2025-11-05",
          publisher: "人事部",
        },
        {
          id: 4,
          title: "新员工入职培训",
          time: "2025-10-20",
          publisher: "人事部",
        },
        {
          id: 5,
          title: "办公设备申领规则",
          time: "2025-09-30",
          publisher: "行政部",
        },
        {
          id: 6,
          title: "财务报销流程更新",
          time: "2025-11-10",
          publisher: "财务部",
        },
        {
          id: 7,
          title: "季度绩效评估通知",
          time: "2025-10-15",
          publisher: "人事部",
        },
        {
          id: 8,
          title: "网络安全培训安排",
          time: "2025-09-20",
          publisher: "技术部",
        },
        {
          id: 9,
          title: "加班申请流程说明",
          time: "2025-11-01",
          publisher: "行政部",
        },
        {
          id: 10,
          title: "团建活动报名通知",
          time: "2025-10-25",
          publisher: "行政部",
        },
        {
          id: 11,
          title: "系统升级维护公告",
          time: "2025-09-25",
          publisher: "技术部",
        },
        {
          id: 12,
          title: "差旅报销标准调整",
          time: "2025-11-15",
          publisher: "财务部",
        },
        {
          id: 13,
          title: "员工福利发放通知",
          time: "2025-10-05",
          publisher: "行政部",
        },
        {
          id: 14,
          title: "会议室预订规则",
          time: "2025-09-10",
          publisher: "行政部",
        },
        {
          id: 15,
          title: "项目进度汇报要求",
          time: "2025-11-20",
          publisher: "技术部",
        },
        {
          id: 16,
          title: "新政策解读会议",
          time: "2025-10-30",
          publisher: "人事部",
        },
        {
          id: 17,
          title: "固定资产盘点通知",
          time: "2025-09-05",
          publisher: "财务部",
        },
        {
          id: 18,
          title: "邮件系统使用规范",
          time: "2025-11-25",
          publisher: "技术部",
        },
        {
          id: 19,
          title: "年假申请截止提醒",
          time: "2025-10-10",
          publisher: "人事部",
        },
        {
          id: 20,
          title: "办公用品采购清单",
          time: "2025-09-01",
          publisher: "行政部",
        },
        {
          id: 21,
          title: "客户接待流程更新",
          time: "2025-12-01",
          publisher: "行政部",
        },
        {
          id: 22,
          title: "代码规范培训通知",
          time: "2025-10-18",
          publisher: "技术部",
        },
        {
          id: 23,
          title: "社保公积金调整",
          time: "2025-09-18",
          publisher: "财务部",
        },
        {
          id: 24,
          title: "部门架构调整公告",
          time: "2025-11-08",
          publisher: "人事部",
        },
        {
          id: 25,
          title: "远程办公设备申请",
          time: "2025-10-22",
          publisher: "行政部",
        },
        {
          id: 26,
          title: "财务审计通知",
          time: "2025-09-22",
          publisher: "财务部",
        },
        {
          id: 27,
          title: "新功能上线说明",
          time: "2025-11-18",
          publisher: "技术部",
        },
        {
          id: 28,
          title: "员工体检安排",
          time: "2025-10-08",
          publisher: "人事部",
        },
        {
          id: 29,
          title: "合同管理流程更新",
          time: "2025-09-12",
          publisher: "行政部",
        },
        {
          id: 30,
          title: "年终总结提交要求",
          time: "2025-12-05",
          publisher: "人事部",
        },
      ],
      searchKeyword: "", // 搜索关键词
      currentPage: 1, // 当前页码
      pageSize: 6, // 每页条数
    };
  },
  computed: {
    // 过滤后的公告列表（结合搜索+分页）
    filteredNoticeList() {
      // 搜索过滤
      let filtered = this.noticeList.filter((item) =>
        item.title.toLowerCase().includes(this.searchKeyword.toLowerCase())
      );
      // 分页处理
      const start = (this.currentPage - 1) * this.pageSize;
      const end = start + this.pageSize;
      return filtered.slice(start, end);
    },
    // 总页数
    totalPages() {
      const filteredTotal = this.noticeList.filter((item) =>
        item.title.toLowerCase().includes(this.searchKeyword.toLowerCase())
      ).length;
      return Math.ceil(filteredTotal / this.pageSize);
    },
  },
  methods: {
    // 搜索公告
    handleSearch() {
      this.currentPage = 1; // 搜索后重置页码
    },
    // 查看公告详情（模拟）
    viewNoticeDetail(item) {
      alert(`查看公告详情：${item.title}`);
      // 实际项目可跳转详情页：this.$router.push(`/notice-detail/${item.id}`)
    },
    // 切换每页条数
    handlePageSizeChange() {
      this.currentPage = 1; // 切换条数后重置页码
    },
  },
};
</script>

<style scoped>
.notice-container {
  width: 90%;
  margin: 30px auto;
  padding: 0 20px;
}

/* 顶部标题+操作区 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.page-header h2 {
  margin: 0;
  color: #1f2937;
  font-weight: 600;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.search-box {
  display: flex;
}

.search-box input {
  height: 36px;
  padding: 0 12px;
  border: 1px solid #ddd;
  border-radius: 4px 0 0 4px;
  outline: none;
}

.search-btn {
  height: 36px;
  padding: 0 15px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
}

.btn-group {
  display: flex;
  gap: 10px;
}

.create-btn,
.dept-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  color: white;
  cursor: pointer;
  transition: background-color 0.3s;
}

.create-btn {
  background-color: #2196f3;
}

.create-btn:hover {
  background-color: #1976d2;
}

.dept-btn {
  background-color: #42b983;
}

.dept-btn:hover {
  background-color: #359469;
}

/* 表格卡片 */
.table-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.notice-table {
  width: 100%;
  border-collapse: collapse;
}

.notice-table th {
  background-color: #f8f9fa;
  color: #495057;
  font-weight: 500;
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #dee2e6;
}

.notice-table td {
  padding: 12px 15px;
  border-bottom: 1px solid #f0f0f0;
  color: #333;
  text-align: left;
}

.title-cell {
  color: #2196f3;
  cursor: pointer;
}

.title-cell:hover {
  text-decoration: underline;
}

.empty-cell {
  text-align: center;
  padding: 40px;
  color: #999;
}

/* 分页组件 */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  gap: 15px;
  padding: 15px 0;
}

.page-btn {
  padding: 6px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: white;
  cursor: pointer;
}

.page-btn:disabled {
  color: #999;
  cursor: not-allowed;
  background-color: #f5f5f5;
}

.page-info {
  color: #666;
}

.page-size-select {
  padding: 6px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>
