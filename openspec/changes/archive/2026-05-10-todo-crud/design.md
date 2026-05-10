# Design

## File Structure

### 源码文件

| 文件 | 说明 |
|------|------|
| `src/todo.ts` | Todo 类型定义、核心 CRUD 函数实现 |

### 测试文件

| 文件 | 说明 |
|------|------|
| `src/__tests__/todo.test.ts` | Todo CRUD 所有函数的单元测试 |

## Test Strategy

### `src/__tests__/todo.test.ts` — 单元测试

- **策略**: 纯单元测试，不依赖外部服务。
- **测试替身**: 无。Todo 操作基于内存存储，每次测试前重置状态。
- **覆盖范围**:
  - `createTodo` — 正常创建、标题为空报错、带 description 创建
  - `listTodos` — 空列表、有数据列表、按 completed 筛选
  - `getTodo` — 按 id 获取存在的 todo、获取不存在的 todo 报错
  - `updateTodo` — 更新 title、更新 completed、更新不存在的 todo 报错
  - `deleteTodo` — 删除存在的 todo 并验证已删除、删除不存在的 todo 报错

### 源码与测试对应关系

| 源码 | 测试 |
|------|------|
| `src/todo.ts` | `src/__tests__/todo.test.ts` |

## Test Command

```bash
npx jest
```
