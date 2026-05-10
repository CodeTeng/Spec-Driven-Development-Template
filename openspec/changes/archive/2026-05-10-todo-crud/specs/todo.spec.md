# Specs

## Scenarios

### Scenario 1: 创建待办成功

- GIVEN: 无前置条件
- WHEN: 调用 `createTodo({ title: "买菜" })`
- THEN: 返回一个 todo 对象，包含唯一 id、title 值为 "买菜"、completed 值为 false

### Scenario 2: 创建待办时标题为空

- GIVEN: 无前置条件
- WHEN: 调用 `createTodo({ title: "" })`
- THEN: 抛出错误，错误信息包含"标题不能为空"

### Scenario 3: 创建待办时带描述

- GIVEN: 无前置条件
- WHEN: 调用 `createTodo({ title: "买菜", description: "买蔬菜和水果" })`
- THEN: 返回的 todo 对象包含 description 字段，值为 "买蔬菜和水果"

### Scenario 4: 查询空待办列表

- GIVEN: 系统中没有任何待办事项
- WHEN: 调用 `listTodos()`
- THEN: 返回空数组 `[]`

### Scenario 5: 查询待办列表

- GIVEN: 系统中存在 3 条待办事项
- WHEN: 调用 `listTodos()`
- THEN: 返回包含 3 个 todo 对象的数组

### Scenario 6: 按完成状态筛选待办

- GIVEN: 系统中有 2 条未完成和 1 条已完成的待办
- WHEN: 调用 `listTodos({ completed: true })`
- THEN: 只返回 1 条已完成状态的待办

### Scenario 7: 按未完成状态筛选待办

- GIVEN: 系统中有 2 条未完成和 1 条已完成的待办
- WHEN: 调用 `listTodos({ completed: false })`
- THEN: 只返回 2 条未完成状态的待办

### Scenario 8: 按 id 获取待办

- GIVEN: 系统中存在一条 id 为指定值的待办
- WHEN: 调用 `getTodo(existingId)`
- THEN: 返回对应的 todo 对象

### Scenario 9: 获取不存在的待办

- GIVEN: 系统中不存在 id 为指定值的待办
- WHEN: 调用 `getTodo(nonExistentId)`
- THEN: 抛出错误，错误信息包含"待办不存在"

### Scenario 10: 修改待办标题

- GIVEN: 系统中存在一条 id 为指定值的待办
- WHEN: 调用 `updateTodo(existingId, { title: "新标题" })`
- THEN: 返回更新后的 todo 对象，title 值为 "新标题"，其他字段保持不变

### Scenario 11: 修改待办完成状态

- GIVEN: 系统中存在一条未完成的待办
- WHEN: 调用 `updateTodo(existingId, { completed: true })`
- THEN: 返回更新后的 todo 对象，completed 值为 true

### Scenario 12: 修改不存在的待办

- GIVEN: 系统中不存在 id 为指定值的待办
- WHEN: 调用 `updateTodo(nonExistentId, { title: "新标题" })`
- THEN: 抛出错误，错误信息包含"待办不存在"

### Scenario 13: 删除待办

- GIVEN: 系统中存在一条 id 为指定值的待办
- WHEN: 调用 `deleteTodo(existingId)`
- THEN: 返回 true，且后续调用 `getTodo(existingId)` 会抛出"待办不存在"错误

### Scenario 14: 删除不存在的待办

- GIVEN: 系统中不存在 id 为指定值的待办
- WHEN: 调用 `deleteTodo(nonExistentId)`
- THEN: 抛出错误，错误信息包含"待办不存在"
