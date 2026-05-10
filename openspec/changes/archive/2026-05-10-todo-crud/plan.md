# Execution Plan

## Steps

### Step 1: RED — createTodo 基础创建测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: `createTodo({ title: "买菜" })` 返回 `{ id: expect.any(String), title: "买菜", completed: false }`
- Expected failure: `createTodo` 函数尚未定义
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 2: GREEN — createTodo 最小实现

- Pass test from: Step 1
- Minimal code: 在 `src/todo.ts` 中定义 Todo 接口和 createTodo 函数，使用 crypto.randomUUID() 生成 id
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 3: RED — createTodo 标题校验测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: `createTodo({ title: "" })` 抛出 `"标题不能为空"`
- Expected failure: 当前 createTodo 未校验空标题
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 4: GREEN — createTodo 标题校验实现

- Pass test from: Step 3
- Minimal code: 在 `createTodo` 开头添加 `if (!title) throw new Error("标题不能为空")`
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 5: RED — createTodo 带描述字段测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: `createTodo({ title: "买菜", description: "买蔬菜和水果" })` 返回对象包含 `description: "买蔬菜和水果"`
- Expected failure: createTodo 尚未处理 description 参数
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 6: GREEN — createTodo 支持 description

- Pass test from: Step 5
- Minimal code: 在 createTodo 中将 description 字段写入返回对象
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 7: RED — listTodos 空列表测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: 无待办时 `listTodos()` 返回 `[]`
- Expected failure: `listTodos` 函数尚未定义
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 8: GREEN — listTodos 最小实现

- Pass test from: Step 7
- Minimal code: 在 `src/todo.ts` 中创建模块级数组存储 todos，实现 listTodos 返回该数组
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 9: RED — listTodos 有数据列表测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: 创建 3 条待办后调用 `listTodos()` 返回长度为 3 的数组
- Expected failure: createTodo 尚未将数据存入模块级存储
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 10: GREEN — createTodo 接入存储

- Pass test from: Step 9
- Minimal code: 在 `createTodo` 中将创建的 todo push 到模块级数组
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 11: RED — listTodos 按 completed 筛选测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: 创建混合状态待办后，`listTodos({ completed: true })` 只返回已完成的，`listTodos({ completed: false })` 只返回未完成的
- Expected failure: listTodos 尚未支持筛选参数
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 12: GREEN — listTodos 筛选实现

- Pass test from: Step 11
- Minimal code: `listTodos` 接收可选 filter 参数，用 `filter` 过滤数组
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 13: REFACTOR — 抽取 listTodos 筛选逻辑

- Cleanup: 抽取内部筛选逻辑保持代码清晰，确保所有测试通过
- Verify: `npx jest`

### Step 14: RED — getTodo 测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: `getTodo(existingId)` 返回对应 todo；`getTodo(nonExistentId)` 抛出 "待办不存在"
- Expected failure: `getTodo` 函数尚未定义
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 15: GREEN — getTodo 实现

- Pass test from: Step 14
- Minimal code: 实现 `getTodo` 按 id 在数组中查找，找到返回 todo，找不到抛错误
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 16: REFACTOR — 抽取 findById 辅助函数

- Cleanup: 抽取 `findById` 内部函数，准备供 getTodo/updateTodo/deleteTodo 复用，确保测试通过
- Verify: `npx jest`

### Step 17: RED — updateTodo 修改标题测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: `updateTodo(existingId, { title: "新标题" })` 返回更新后的 todo，title 为 "新标题"
- Expected failure: `updateTodo` 函数尚未定义
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 18: GREEN — updateTodo 最小实现

- Pass test from: Step 17
- Minimal code: 实现 `updateTodo`，使用 findById 查找，后用 Object.assign 合并更新字段
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 19: RED — updateTodo 修改完成状态测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: `updateTodo(existingId, { completed: true })` 返回 todo 的 completed 为 true
- Expected failure: 需要验证 partial update 行为正确（可能已通过，需确认）
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 20: GREEN — updateTodo partial 更新

- Pass test from: Step 19
- Minimal code: 确保 `updateTodo` 只修改传入的字段，未传入字段保留原值
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 21: RED — updateTodo 不存在时报错测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: `updateTodo(nonExistentId, { title: "x" })` 抛出 "待办不存在"
- Expected failure: updateTodo 尚未校验 id 是否存在
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 22: GREEN — updateTodo 不存在校验

- Pass test from: Step 21
- Minimal code: 在 `updateTodo` 中调用 findById 时若找不到则抛错误（复用现有逻辑）
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 23: RED — deleteTodo 删除测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: `deleteTodo(existingId)` 返回 true，且后续 `getTodo(existingId)` 抛出 "待办不存在"
- Expected failure: `deleteTodo` 函数尚未定义
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 24: GREEN — deleteTodo 实现

- Pass test from: Step 23
- Minimal code: 实现 `deleteTodo`，用 splice 从数组中移除匹配的 todo，返回 true
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 25: RED — deleteTodo 不存在时报错测试

- Test file: `src/__tests__/todo.test.ts`
- Assertion: `deleteTodo(nonExistentId)` 抛出 "待办不存在"
- Expected failure: deleteTodo 尚未校验 id 是否存在
- Verify: `npx jest src/__tests__/todo.test.ts`

### Step 26: GREEN — deleteTodo 不存在校验

- Pass test from: Step 25
- Minimal code: `deleteTodo` 对不存在的 id 抛出错误
- Verify: `npx jest`

---

## Execution Mode Selection

REQUIRED: Use superpowers:subagent-driven-development skill.
DO NOT: use executing-plans or inline execution.
