# 提示词模板桌面客户端 - 实现任务计划

## [x] Task 1: 项目初始化与脚手架搭建
- **Priority**: P0
- **Depends On**: None
- **Description**: 
  - 使用 Tauri v2 + React + TypeScript 初始化项目
  - 配置开发环境和构建脚本
  - 验证应用可以正常启动和打包
- **Acceptance Criteria Addressed**: NFR-1, NFR-5
- **Test Requirements**:
  - `programmatic` TR-1.1: 执行 `pnpm tauri dev` 可以正常启动桌面应用
  - `programmatic` TR-1.2: 执行 `pnpm tauri build` 可以成功打包
  - `human-judgement` TR-1.3: 项目结构清晰，符合 Tauri 最佳实践
- **Notes**: 使用 pnpm 作为包管理器

## [x] Task 2: SQLite 数据库层实现（Rust 端）
- **Priority**: P0
- **Depends On**: Task 1
- **Description**: 
  - 集成 rusqlite 或 tauri-plugin-sql
  - 创建 templates 表（id, name, content, created_at, updated_at）
  - 实现模板的 CRUD Tauri commands
- **Acceptance Criteria Addressed**: FR-5, FR-6, FR-7, FR-8, AC-3, AC-4, AC-5, AC-7
- **Test Requirements**:
  - `programmatic` TR-2.1: create_template 命令可保存模板并返回 id
  - `programmatic` TR-2.2: list_templates 命令返回所有模板列表
  - `programmatic` TR-2.3: get_template 命令根据 id 返回模板详情
  - `programmatic` TR-2.4: update_template 命令可更新模板内容
  - `programmatic` TR-2.5: delete_template 命令可删除指定模板
  - `programmatic` TR-2.6: 重启应用后数据仍然存在
- **Notes**: 数据库文件存放在 Tauri app_data_dir 目录下

## [ ] Task 3: 模板解析与合成核心逻辑
- **Priority**: P0
- **Depends On**: Task 1
- **Description**: 
  - 实现 `{{变量名}}` 格式的变量解析函数
  - 实现变量值替换合成函数
  - 去重处理重复变量名
  - 变量名校验（字母、数字、下划线）
- **Acceptance Criteria Addressed**: FR-1, FR-2, FR-3, FR-4, AC-1, AC-2
- **Test Requirements**:
  - `programmatic` TR-3.1: parseVariables("你好{{name}}") 返回 ["name"]
  - `programmatic` TR-3.2: 重复变量名只返回一次
  - `programmatic` TR-3.3: renderTemplate("你好{{name}}", {name: "世界"}) 返回 "你好世界"
  - `programmatic` TR-3.4: 没有对应值的变量保持原样或显示为空（需明确）
  - `programmatic` TR-3.5: 支持中文变量名
- **Notes**: 在前端 TypeScript 中实现，简单场景不需要 mustache 全功能库

## [x] Task 4: 模板编辑区组件
- **Priority**: P0
- **Depends On**: Task 1, Task 3
- **Description**: 
  - 实现多行文本编辑器组件
  - 支持实时输入
  - 提供模板名称输入框
  - 保存按钮
- **Acceptance Criteria Addressed**: FR-1, FR-5, AC-1, AC-3
- **Test Requirements**:
  - `programmatic` TR-4.1: 文本编辑区可输入多行文本
  - `programmatic` TR-4.2: 输入内容变化时触发回调
  - `programmatic` TR-4.3: 点击保存按钮调用保存接口
  - `human-judgement` TR-4.4: 编辑区布局美观，高度自适应
- **Notes**: 使用 textarea 或简单的 code editor 组件

## [ ] Task 5: 变量输入区组件
- **Priority**: P0
- **Depends On**: Task 3, Task 4
- **Description**: 
  - 根据解析出的变量动态生成输入表单
  - 每个变量对应一个输入框
  - 变量值变化实时通知父组件
- **Acceptance Criteria Addressed**: FR-3, AC-1, AC-2
- **Test Requirements**:
  - `programmatic` TR-5.1: 传入变量数组后正确渲染对应数量的输入框
  - `programmatic` TR-5.2: 输入值变化时触发 onChange 回调
  - `programmatic` TR-5.3: 变量名作为输入框标签显示
  - `human-judgement` TR-5.4: 表单布局整齐，标签清晰
- **Notes**: 变量列表为空时显示提示文字

## [ ] Task 6: 合成结果预览区组件
- **Priority**: P0
- **Depends On**: Task 3, Task 5
- **Description**: 
  - 实时显示合成后的完整提示词
  - 提供一键复制按钮
  - 支持滚动查看长文本
- **Acceptance Criteria Addressed**: FR-4, FR-9, AC-2, AC-6
- **Test Requirements**:
  - `programmatic` TR-6.1: 模板或变量值变化时预览内容实时更新
  - `programmatic` TR-6.2: 点击复制按钮将内容复制到剪贴板
  - `programmatic` TR-6.3: 复制成功后有视觉反馈
  - `human-judgement` TR-6.4: 预览区有合适的边框和背景区分
- **Notes**: 使用 navigator.clipboard 或 Tauri 的 clipboard API

## [ ] Task 7: 模板列表侧边栏组件
- **Priority**: P0
- **Depends On**: Task 2, Task 4
- **Description**: 
  - 显示已保存模板列表
  - 点击模板加载到编辑区
  - 删除模板功能（带确认）
- **Acceptance Criteria Addressed**: FR-6, FR-7, FR-8, AC-4, AC-5, AC-7
- **Test Requirements**:
  - `programmatic` TR-7.1: 应用启动时加载并显示所有已保存模板
  - `programmatic` TR-7.2: 点击模板项加载模板内容
  - `programmatic` TR-7.3: 点击删除按钮弹出确认对话框
  - `programmatic` TR-7.4: 确认删除后模板从列表和数据库中移除
  - `human-judgement` TR-7.5: 列表样式美观，选中状态清晰
- **Notes**: 支持模板名称搜索可作为 P2 优化项

## [ ] Task 8: 整体页面布局与样式
- **Priority**: P1
- **Depends On**: Task 4, Task 5, Task 6, Task 7
- **Description**: 
  - 三栏布局：左侧模板列表 + 中间编辑区和变量区 + 右侧预览区
  - 响应式布局（窗口缩放时适配）
  - 统一的视觉风格和间距
- **Acceptance Criteria Addressed**: NFR-3, AC-8
- **Test Requirements**:
  - `human-judgement` TR-8.1: 三栏布局比例合理，信息层次清晰
  - `human-judgement` TR-8.2: 窗口缩小时布局不混乱
  - `human-judgement` TR-8.3: 整体视觉风格统一、简洁
- **Notes**: 使用 CSS Modules 或 Tailwind CSS

## [x] Task 9: 集成测试与体验优化
- **Priority**: P1
- **Depends On**: Task 8
- **Description**: 
  - 端到端功能联调
  - 错误处理和异常情况处理
  - 空状态提示
  - 保存成功/失败提示
- **Acceptance Criteria Addressed**: AC-1 ~ AC-8
- **Test Requirements**:
  - `programmatic` TR-9.1: 完整流程：创建模板 → 保存 → 重新加载 → 修改变量 → 复制，全部正常
  - `programmatic` TR-9.2: 模板名称为空时保存给出提示
  - `programmatic` TR-9.3: 模板内容为空时给出友好提示
  - `human-judgement` TR-9.4: 整体操作流畅，无明显卡顿
- **Notes**: 包含加载状态、错误提示等用户反馈
