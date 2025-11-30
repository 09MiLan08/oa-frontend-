<template>
  <div class="dept-page">
    <!-- 面包屑导航 -->
    <div class="breadcrumb">
      <span>首页</span>
      <i class="iconfont icon-arrow-right"></i>
      <span>组织管理</span>
      <i class="iconfont icon-arrow-right"></i>
      <span>部门列表</span>
    </div>

    <!-- 页面标题+操作区 -->
    <div class="page-header">
      <h2 class="page-title">部门列表</h2>
      <button class="add-dept-btn">
        <i class="iconfont icon-plus"></i> 新增部门
      </button>
    </div>

    <!-- 部门卡片容器 -->
    <div class="dept-card-container">
      <!-- 部门卡片 -->
      <div
        v-for="dept in deptList"
        :key="dept.id"
        class="dept-card"
        @mouseenter="hoveredCard = dept.id"
        @mouseleave="hoveredCard = null"
      >
        <!-- 部门图标+名称 -->
        <div class="dept-header">
          <div class="dept-icon" :style="{ backgroundColor: dept.color }">
            {{ dept.name.substring(0, 1) }}
          </div>
          <div class="dept-name">{{ dept.name }}</div>
        </div>

        <!-- 部门详情 -->
        <div class="dept-info">
          <div class="info-item">
            <span class="label">负责人：</span>
            <span class="value">{{ dept.leader }}</span>
          </div>
          <div class="info-item">
            <span class="label">成员数：</span>
            <span class="value">{{ dept.memberCount }}人</span>
          </div>
          <div class="info-item">
            <span class="label">部门职责：</span>
            <span class="value">{{ dept.desc }}</span>
          </div>
        </div>

        <!-- 卡片操作按钮（hover时显示） -->
        <div class="dept-actions" v-show="hoveredCard === dept.id">
          <button class="edit-btn">编辑</button>
          <button class="detail-btn">详情</button>
        </div>
      </div>

      <!-- 空数据占位 -->
      <div class="empty-state" v-if="deptList.length === 0">
        <i class="iconfont icon-empty"></i>
        <p>暂无部门数据</p>
      </div>
    </div>

    <!-- 返回按钮 -->
    <div class="btn-area">
      <button class="back-btn" @click="$router.push('/notice-list')">
        <i class="iconfont icon-arrow-left"></i> 返回公告列表
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "DepartmentList",
  data() {
    return {
      hoveredCard: null, // 鼠标悬浮的卡片ID
      // 丰富的部门模拟数据
      deptList: [
        {
          id: 1,
          name: "行政部",
          leader: "张三",
          memberCount: 5,
          desc: "负责行政后勤、办公用品管理",
          color: "#42b983",
        },
        {
          id: 2,
          name: "技术部",
          leader: "李四",
          memberCount: 12,
          desc: "负责系统开发、技术维护",
          color: "#2196f3",
        },
        {
          id: 3,
          name: "人事部",
          leader: "王五",
          memberCount: 3,
          desc: "负责人力资源、招聘培训",
          color: "#ff9800",
        },
        {
          id: 4,
          name: "财务部",
          leader: "赵六",
          memberCount: 4,
          desc: "负责财务核算、资金管理",
          color: "#9c27b0",
        },
        {
          id: 5,
          name: "市场部",
          leader: "孙七",
          memberCount: 8,
          desc: "负责市场推广、品牌建设",
          color: "#e91e63",
        },
        {
          id: 6,
          name: "产品部",
          leader: "周八",
          memberCount: 6,
          desc: "负责产品规划、需求分析",
          color: "#00bcd4",
        },
      ],
    };
  },
};
</script>

<style scoped>
.dept-page {
  width: 85%;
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

/* 页面标题区 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.page-title {
  color: #1f2937;
  font-weight: 600;
  margin: 0;
}

.add-dept-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 16px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

/* 部门卡片容器 */
.dept-card-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

/* 部门卡片 */
.dept-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  padding: 20px;
  position: relative;
  transition: transform 0.2s, box-shadow 0.2s;
}

.dept-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* 部门头部（图标+名称） */
.dept-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
}

.dept-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
}

.dept-name {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}

/* 部门信息 */
.dept-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.info-item {
  display: flex;
  font-size: 14px;
}

.info-item .label {
  color: #666;
  width: 70px;
  flex-shrink: 0;
}

.info-item .value {
  color: #333;
}

/* 卡片操作按钮 */
.dept-actions {
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  gap: 8px;
}

.edit-btn,
.detail-btn {
  padding: 4px 8px;
  font-size: 12px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
}

.edit-btn {
  background-color: #f5f7fa;
  color: #666;
}

.detail-btn {
  background-color: #e8f4f8;
  color: #2196f3;
}

/* 空数据状态 */
.empty-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: 80px 0;
  color: #999;
}

.empty-state .iconfont {
  font-size: 48px;
  margin-bottom: 16px;
}

/* 返回按钮区 */
.btn-area {
  margin-top: 20px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 10px 20px;
  background-color: #f5f7fa;
  color: #666;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.back-btn:hover {
  background-color: #e9ecef;
}
</style>
