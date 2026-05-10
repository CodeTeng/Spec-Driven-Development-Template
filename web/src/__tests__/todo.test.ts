import { createTodo, listTodos, clearTodos, getTodo, updateTodo, deleteTodo } from "../todo";

describe("createTodo", () => {
  beforeEach(() => {
    clearTodos();
  });

  it("应该创建一个待办事项并返回包含 id、title 和 completed 的对象", () => {
    const result = createTodo({ title: "买菜" });

    expect(result).toMatchObject({
      id: expect.any(String),
      title: "买菜",
      completed: false,
    });
  });

  it("标题为空时应该抛出错误", () => {
    expect(() => createTodo({ title: "" })).toThrow("标题不能为空");
  });

  it("创建待办时应支持可选的 description 字段", () => {
    const result = createTodo({ title: "买菜", description: "买蔬菜和水果" });

    expect(result).toMatchObject({
      id: expect.any(String),
      title: "买菜",
      completed: false,
      description: "买蔬菜和水果",
    });
  });
});

describe("listTodos", () => {
  beforeEach(() => {
    clearTodos();
  });

  it("查询空待办列表时应返回空数组", () => {
    const result = listTodos();
    expect(result).toEqual([]);
  });

  it("创建 3 条待办后查询列表应返回包含 3 个 todo 对象的数组", () => {
    createTodo({ title: "任务一" });
    createTodo({ title: "任务二" });
    createTodo({ title: "任务三" });

    const result = listTodos();

    expect(result).toHaveLength(3);
    expect(result[0].title).toBe("任务一");
    expect(result[1].title).toBe("任务二");
    expect(result[2].title).toBe("任务三");
  });

  it("按已完成状态筛选待办时应只返回已完成的待办", () => {
    createTodo({ title: "未完成1" });
    const completed = createTodo({ title: "已完成1" });
    completed.completed = true;
    createTodo({ title: "未完成2" });

    const result = listTodos({ completed: true });

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("已完成1");
  });

  it("按未完成状态筛选待办时应只返回未完成的待办", () => {
    createTodo({ title: "未完成1" });
    const completed = createTodo({ title: "已完成1" });
    completed.completed = true;
    createTodo({ title: "未完成2" });

    const result = listTodos({ completed: false });

    expect(result).toHaveLength(2);
    expect(result[0].title).toBe("未完成1");
    expect(result[1].title).toBe("未完成2");
  });
});

describe("getTodo", () => {
  beforeEach(() => {
    clearTodos();
  });

  it("按 id 获取待办时应返回对应的 todo 对象", () => {
    const todo = createTodo({ title: "测试待办" });
    const result = getTodo(todo.id);

    expect(result).toEqual(todo);
  });

  it("获取不存在的待办时应抛出错误", () => {
    expect(() => getTodo("non-existent-id")).toThrow("待办不存在");
  });
});

describe("updateTodo", () => {
  beforeEach(() => {
    clearTodos();
  });

  it("应该修改待办标题并返回更新后的 todo", () => {
    const todo = createTodo({ title: "原始标题" });
    const updated = updateTodo(todo.id, { title: "新标题" });

    expect(updated.title).toBe("新标题");
    expect(updated.completed).toBe(false);
    expect(updated.id).toBe(todo.id);

    // 验证修改已持久化
    const persisted = getTodo(todo.id);
    expect(persisted.title).toBe("新标题");
  });

  it("应该修改待办的完成状态", () => {
    const todo = createTodo({ title: "测试" });
    const updated = updateTodo(todo.id, { completed: true });

    expect(updated.completed).toBe(true);
    expect(updated.title).toBe("测试");
  });

  it("部分更新时只应修改传入的字段", () => {
    const todo = createTodo({ title: "标题", description: "描述" });
    const updated = updateTodo(todo.id, { title: "新标题" });

    expect(updated.title).toBe("新标题");
    expect(updated.completed).toBe(false);
    expect(updated.description).toBe("描述");
  });

  it("修改不存在的待办时应抛出错误", () => {
    expect(() => updateTodo("non-existent-id", { title: "新标题" })).toThrow("待办不存在");
  });

  it("标题更新为空字符串时应抛出错误", () => {
    const todo = createTodo({ title: "原始标题" });
    expect(() => updateTodo(todo.id, { title: "" })).toThrow("标题不能为空");
  });

  it("标题更新为空白字符时应抛出错误", () => {
    const todo = createTodo({ title: "原始标题" });
    expect(() => updateTodo(todo.id, { title: "   " })).toThrow("标题不能为空");
  });
});

describe("deleteTodo", () => {
  beforeEach(() => {
    clearTodos();
  });

  it("删除存在的待办应返回 true", () => {
    const todo = createTodo({ title: "待删除" });
    const result = deleteTodo(todo.id);

    expect(result).toBe(true);
  });

  it("删除后调用 getTodo 应抛出错误", () => {
    const todo = createTodo({ title: "待删除" });
    deleteTodo(todo.id);

    expect(() => getTodo(todo.id)).toThrow("待办不存在");
  });

  it("删除不存在的待办应抛出错误", () => {
    expect(() => deleteTodo("non-existent-id")).toThrow("待办不存在");
  });
});
