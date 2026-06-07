# 提示词模板桌面客户端 - Product Requirement Document

## Overview
- **Summary**: 一个桌面端提示词模板管理工具，用户可以创建包含变量占位符的提示词模板，输入变量值后自动合成完整提示词，并支持模板的保存与复用。
- **Purpose**: 解决日常使用 AI 提示词时反复修改变量内容的效率问题，通过模板化管理快速生成定制化提示词。
- **Target Users**: 需要频繁使用和调整 AI 提示词的内容创作者、开发者、产品经理等。

## Goals
- 用户可以输入带变量占位符的提示词模板
- 系统自动识别模板中的变量并生成对应输入表单
- 用户输入变量值后实时预览合成后的完整提示词
- 支持模板的命名保存、加载、删除管理
- 数据本地持久化存储，离线可用

## Non-Goals (Out of Scope)
- 不提供云端同步功能
- 不提供模板市场或社区分享
- 不集成 AI 模型调用，仅做模板管理和提示词合成
- 不支持复杂的条件逻辑或嵌套变量
- 不提供多语言国际化（仅中文界面）

## Background & Context
- 项目为全新开发，从零开始
- 技术栈：Tauri + React + TypeScript + SQLite
- 目标平台：Windows（优先），macOS/Linux 可兼容
- 变量语法：`{{变量名}}` Mustache 风格

## Functional Requirements
- **FR-1**: 用户可以在编辑区输入/编辑提示词模板内容
- **FR-2**: 系统自动解析模板中的 `{{变量名}}` 占位符
- **FR-3**: 根据解析出的变量动态生成变量输入表单
- **FR-4**: 实时合成并展示最终提示词（变量替换后）
- **FR-5**: 用户可以为模板命名并保存到本地数据库
- **FR-6**: 用户可以查看已保存的模板列表
- **FR-7**: 用户可以加载/选择已保存的模板
- **FR-8**: 用户可以删除已保存的模板
- **FR-9**: 用户可以一键复制合成后的提示词到剪贴板

## Non-Functional Requirements
- **NFR-1**: 应用启动时间 < 2 秒
- **NFR-2**: 模板解析与合成响应 < 100ms（实时感）
- **NFR-3**: 界面简洁直观，新手 1 分钟内可上手
- **NFR-4**: 数据持久化可靠，退出后数据不丢失
- **NFR-5**: 应用打包体积 < 20MB

## Constraints
- **Technical**: Tauri v2 + React 18 + TypeScript + SQLite
- **Business**: 纯本地工具，无后端服务
- **Dependencies**: 
  - Tauri 框架
  - React 前端框架
  - SQLite 本地数据库
  - mustache.js 或自行实现模板解析

## Assumptions
- 用户熟悉基本的模板变量概念
- 模板内容为纯文本，不涉及富文本格式
- 变量名仅包含字母、数字、下划线
- 单用户使用，不需要多用户隔离

## Acceptance Criteria

### AC-1: 模板编辑与变量解析
- **Given**: 用户打开应用，看到模板编辑区
- **When**: 用户在模板编辑区输入包含 `{{变量名}}` 的文本
- **Then**: 系统自动识别出所有变量，在变量区生成对应的输入框
- **Verification**: `programmatic`
- **Notes**: 重复的变量名只生成一个输入框

### AC-2: 实时合成提示词
- **Given**: 模板中已定义变量，且变量输入框已生成
- **When**: 用户在变量输入框中输入值
- **Then**: 合成区实时显示变量替换后的完整提示词
- **Verification**: `programmatic`

### AC-3: 保存模板
- **Given**: 用户已编辑好模板内容
- **When**: 用户输入模板名称并点击保存按钮
- **Then**: 模板被保存到本地数据库，模板列表中出现该模板
- **Verification**: `programmatic`

### AC-4: 加载模板
- **Given**: 本地已保存有模板
- **When**: 用户在模板列表中点击某个模板
- **Then**: 模板内容加载到编辑区，变量区自动更新
- **Verification**: `programmatic`

### AC-5: 删除模板
- **Given**: 本地已保存有模板
- **When**: 用户点击某个模板的删除按钮并确认
- **Then**: 该模板从数据库和列表中移除
- **Verification**: `programmatic`

### AC-6: 复制合成结果
- **Given**: 合成区已显示完整提示词
- **When**: 用户点击复制按钮
- **Then**: 合成后的提示词被复制到系统剪贴板，并给出成功提示
- **Verification**: `programmatic`

### AC-7: 数据持久化
- **Given**: 用户已保存若干模板
- **When**: 关闭应用后重新打开
- **Then**: 之前保存的模板列表完整可用
- **Verification**: `programmatic`

### AC-8: 界面可用性
- **Given**: 用户首次打开应用
- **When**: 用户浏览界面
- **Then**: 界面布局清晰，功能区域分明，操作流程直观
- **Verification**: `human-judgment`

## Open Questions
- [ ] 是否需要支持模板分类/标签？
- [ ] 是否需要支持导入/导出模板（JSON格式）？
- [ ] 变量是否需要支持默认值？
