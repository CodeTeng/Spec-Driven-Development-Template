# Proposal

## Problem

目前项目还没有任何业务功能代码。我们需要构建一个 Todo CRUD 应用，提供创建、查看、修改、删除待办事项的核心能力，为后续开发奠定基础。

## Testable Behaviors

### 创建待办

- WHEN `createTodo({ title: "买菜" })` 被调用 THEN 返回一个新 todo 对象，包含唯一 id、title 为 "买菜"、completed 为 false
- WHEN `createTodo({ title: "" })` 被调用 THEN 抛出错误，提示标题不能为空
- WHEN `createTodo({ title: "买菜", description: "买蔬菜和水果" })` 被调用 THEN 返回的 todo 对象包含 description 字段

### 查询待办

- WHEN `listTodos()` 被调用且没有待办事项 THEN 返回空数组
- WHEN `listTodos()` 被调用且存在 3 条待办 THEN 返回包含 3 个 todo 对象的数组
- WHEN `listTodos({ completed: true })` 被调用 THEN 只返回已完成状态的待办
- WHEN `listTodos({ completed: false })` 被调用 THEN 只返回未完成状态的待办
- WHEN `getTodo(existingId)` 被调用 THEN 返回对应的 todo 对象
- WHEN `getTodo(nonExistentId)` 被调用 THEN 抛出错误，提示待办不存在

### 修改待办

- WHEN `updateTodo(existingId, { title: "新标题" })` 被调用 THEN 返回更新后的 todo，title 为 "新标题"
- WHEN `updateTodo(existingId, { completed: true })` 被调用 THEN 返回更新后的 todo，completed 为 true
- WHEN `updateTodo(nonExistentId, { title: "新标题" })` 被调用 THEN 抛出错误，提示待办不存在

### 删除待办

- WHEN `deleteTodo(existingId)` 被调用 THEN 返回 true，且该 todo 无法再被查找到
- WHEN `deleteTodo(nonExistentId)` 被调用 THEN 抛出错误，提示待办不存在

## Acceptance Criteria

- 所有测试通过
- 支持创建、查询（列表+单个）、修改、删除 todo 项
- 输入校验：title 不能为空
- 操作不存在的 todo 时抛出明确错误
