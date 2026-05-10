# Tasks

## Atomic TDD Task List

### Feature: createTodo — 基础创建

- [x] RED: 编写失败测试 — 调用 `createTodo({ title: "买菜" })` 应返回包含 id、title="买菜"、completed=false 的 todo 对象
- [x] GREEN: 最小实现 — 实现 `createTodo` 函数，接收参数并返回符合结构的 todo 对象（使用 UUID 生成 id）

### Feature: createTodo — 标题校验

- [x] RED: 编写失败测试 — 调用 `createTodo({ title: "" })` 应抛出 "标题不能为空" 错误
- [x] GREEN: 最小实现 — 在 `createTodo` 中添加 title 非空校验

### Feature: createTodo — 描述字段

- [x] RED: 编写失败测试 — 调用 `createTodo({ title: "买菜", description: "买蔬菜和水果" })` 返回的对象应包含 description 字段
- [x] GREEN: 最小实现 — `createTodo` 支持可选的 description 参数

### Feature: listTodos — 空列表

- [x] RED: 编写失败测试 — 在无待办时调用 `listTodos()` 应返回空数组
- [x] GREEN: 最小实现 — 实现 `listTodos` 函数，返回存储中所有 todo 的数组

### Feature: listTodos — 有数据列表

- [x] RED: 编写失败测试 — 创建 3 条待办后调用 `listTodos()` 应返回包含 3 个对象的数组
- [x] GREEN: 最小实现 — `createTodo` 将 todo 追加到内部存储，`listTodos` 返回完整列表

### Feature: listTodos — 按 completed 筛选

- [x] RED: 编写失败测试 — 创建混合状态的待办后，`listTodos({ completed: true })` 只返回已完成的；`listTodos({ completed: false })` 只返回未完成的
- [x] GREEN: 最小实现 — `listTodos` 支持可选的 `filter` 参数按 completed 状态筛选

### Feature: listTodos — REFACTOR

- [x] REFACTOR: 重构 `listTodos` 函数，抽取筛选逻辑以保持代码清晰，确保所有测试仍然通过

### Feature: getTodo — 按 id 查询

- [x] RED: 编写失败测试 — `getTodo(existingId)` 返回对应 todo；`getTodo(nonExistentId)` 抛出 "待办不存在" 错误
- [x] GREEN: 最小实现 — 实现 `getTodo` 函数，按 id 查找并返回 todo，找不到时抛出错误

### Feature: getTodo — REFACTOR

- [x] REFACTOR: 抽取 findById 内部辅助函数，供 getTodo、updateTodo、deleteTodo 复用，确保测试通过

### Feature: updateTodo — 修改标题

- [x] RED: 编写失败测试 — `updateTodo(existingId, { title: "新标题" })` 返回更新后的 todo，title 为 "新标题"
- [x] GREEN: 最小实现 — 实现 `updateTodo` 函数，按 id 查找并合并更新字段

### Feature: updateTodo — 修改完成状态

- [x] RED: 编写失败测试 — `updateTodo(existingId, { completed: true })` 返回的 todo 中 completed 为 true
- [x] GREEN: 最小实现 — `updateTodo` 支持 partial 更新，只修改传入的字段

### Feature: updateTodo — 更新不存在的待办

- [x] RED: 编写失败测试 — `updateTodo(nonExistentId, { title: "x" })` 抛出 "待办不存在" 错误
- [x] GREEN: 最小实现 — `updateTodo` 对不存在 id 抛出错误

### Feature: deleteTodo — 删除待办

- [x] RED: 编写失败测试 — `deleteTodo(existingId)` 返回 true，且后续 `getTodo(existingId)` 抛出 "待办不存在"
- [x] GREEN: 最小实现 — 实现 `deleteTodo` 函数，从存储中移除对应 todo

### Feature: deleteTodo — 删除不存在的待办

- [x] RED: 编写失败测试 — `deleteTodo(nonExistentId)` 抛出 "待办不存在" 错误
- [x] GREEN: 最小实现 — `deleteTodo` 对不存在 id 抛出错误
