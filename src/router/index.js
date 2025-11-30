import { createRouter, createWebHashHistory } from "vue-router";
import NoticeList from "@/views/NoticeList";
import ApprovalCreate from "@/views/ApprovalCreate";
import DepartmentList from "@/views/DepartmentList";
import LoginPage from "@/views/LoginPage";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", redirect: "/login" },
    { path: "/login", component: LoginPage, name: "登录" },
    { path: "/notice-list", component: NoticeList, name: "公告列表" },
    { path: "/approval-create", component: ApprovalCreate, name: "创建审批" },
    { path: "/department-list", component: DepartmentList, name: "部门列表" },
  ],
});

export default router;
