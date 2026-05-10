# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 1. 项目概述

基于 **OpenSpec + SuperPowers SDD（规范驱动开发）** 的通用项目模板。通过「提案 → 规格 → 设计 → 任务 → 计划 → 执行 → 归档」工作流管线，配合原子化 TDD（RED → GREEN → REFACTOR）和子代理隔离执行，实现证据驱动、可验证的软件开发。

→ 详见 `openspec/config.yaml`

---

## 2. 快速命令

```bash
# 质量检查（Makefile 统一入口）
make check                            # 完整检查（类型 + 测试）
make test                             # 运行全部测试
make test-coverage                    # 测试 + 覆盖率
make lint-type                        # 类型检查
bash scripts/lint-deps.sh             # 分层依赖检查

# OpenSpec SDD 工作流（通过技能调用）
/opsx:propose                        # 创建变更提案
/opsx:apply                          # 按 TDD 任务逐步实现
/opsx:archive                        # 完成后归档变更
/opsx:explore                        # 探索模式——在变更前/中理清思路
```

---

## 3. 源码架构

### 项目全景

```
CLAUDE.md                  # AI Coding 项目指令（核心入口）
AGENTS.md                  # 内容指向 CLAUDE.md
README.md                  # 给人看的项目说明
Makefile                   # 质量检查统一入口（lint-arch/format/build/test）
src/                       # 生产源码
  __tests__/               #   单元测试
openspec/                  # OpenSpec 工作流配置与产物（不动）
scripts/                   # 辅助脚本
  lint-deps.sh             #   分层依赖检查
docs/                      # 详细文档
  architecture.md          #   分层架构、依赖规则、领域模型
  development.md           #   环境要求、构建运行、测试、数据库
  design-docs/             #   设计文档（API、组件库、集成等）
user-guide/                # 用户手册（AI 基于代码生成）
reference-projects/        # 参考项目（git submodule，只读）
```

### 核心子系统

| 子系统 | 入口 | 说明 |
|--------|------|------|
| 业务逻辑 | `src/` | 核心业务代码 |
| 类型系统 | `src/` | 接口与类型定义 |
| 测试 | `src/__tests__/` | 单元测试 / 集成测试 |

→ 详见 `docs/architecture.md`

---

## 4. OpenSpec 工作流架构

所有代码变更通过 `openspec/` 目录下定义的 `tdd-driven` schema 进行管理。

### 目录结构

```
openspec/
  config.yaml                        # schema 声明 + context + rules
  schemas/tdd-driven/
    schema.yaml                      # 工作流定义（artifacts → apply 流程）
    templates/                       # 各阶段文档模板
      proposal.md                    #   变更提案（WHEN/THEN 可测试行为）
      spec.md                        #   行为规格（GIVEN/WHEN/THEN 场景）
      design.md                      #   技术设计（文件列表 + 测试策略）
      tasks.md                       #   原子化 TDD 任务清单
      plan.md                        #   执行计划（步骤 → 验证命令）
  specs/                             # 当前功能规格
  changes/archive/                   # 已完成变更归档
```

### 工作流管线

```
propose ──→ specs ──→ design ──→ tasks ──→ plans ──→ apply
 (提案)     (规格)    (设计)     (任务)    (计划)    (执行)
```

各阶段依赖关系由 `schema.yaml` 中的 `requires` 字段定义。

### 阶段说明

| 阶段 | 技能命令 | 产物 | 核心约束 |
|------|----------|------|----------|
| Propose | `/opsx:propose` | `proposal.md` | 用 WHEN/THEN 列出可测试行为，不写实现 |
| Specs | 内置于 propose | `specs/**/*.md` | GIVEN/WHEN/THEN 格式，每场景可独立测试 |
| Design | 内置于 propose | `design.md` | 精确文件路径 + 测试策略 + 测试命令 |
| Tasks | 内置于 propose | `tasks.md` | checkbox 格式，每任务仅一个 TDD 阶段 |
| Plans | 内置于 propose | `plan.md` | 每步对应一个任务，附验证命令 |
| Apply | `/opsx:apply` | 代码 + 测试 | 必须用 `subagent-driven-development` 执行 |

### Apply 执行规则

1. 每个任务是一个原子 TDD 阶段——每个任务派遣一个子代理
2. 禁止并行派遣多个实现子代理
3. 任务必须按顺序执行
4. RED 任务必须包含测试失败输出；若全部通过 → 重新派遣
5. GREEN 任务必须包含测试通过输出；若仍失败 → 重新派遣
6. 每任务完成后：Spec 审查 → 代码质量审查 → 标记完成 → 继续下一个
7. 全部完成后：运行完整测试套件 → 验证 spec → 检查覆盖率

→ 详见 `openspec/schemas/tdd-driven/schema.yaml`

---

## 5. 关键约定

- **TDD 原子性**：每个任务只能是 RED / GREEN / REFACTOR 之一，禁止合并
- **GREEN 引用 RED**：每个 GREEN 任务必须引用对应的 RED 任务
- **测试先行**：所有生产代码必须有对应的测试
- **测试文件命名**：`src/__tests__/*.test.ts`（或按项目测试框架配置）
- **测试状态隔离**：每个 describe 块通过 `beforeEach` 重置状态
- **类型安全**：开启 strict 模式，所有接口必须有完整类型定义
- **子代理执行**：apply 阶段必须使用 `subagent-driven-development` 技能，禁止 inline 执行
- **分层依赖**：生产代码禁止 import 测试代码 → 运行 `scripts/lint-deps.sh` 自动检查

---

## 6. 本地开发及验证流程

TDD 微循环：

```
1. 编写失败测试（RED）
   ↓  运行单个测试  →  预期：测试失败
2. 最小实现让测试通过（GREEN）
   ↓  运行单个测试  →  预期：测试通过
3. 重构（REFACTOR，可选）
   ↓  运行全部测试  →  预期：全部通过
```

完整 OpenSpec 变更流程：

```
/opsx:propose 描述变更 → 审查产物 → /opsx:apply 执行任务 → /opsx:archive 归档
```

→ 详见 `docs/development.md`

---

## 7. 质量检查

```bash
make check                # 完整检查（类型 + 测试）
make test                 # 单元测试
make test-coverage        # 测试覆盖率
make lint-type            # 类型检查
bash scripts/lint-deps.sh # 分层依赖检查
```

→ 详见 `Makefile`

---

## 8. 参考项目约定

- OpenSpec schema 定义：`openspec/schemas/tdd-driven/schema.yaml`（工作流权威来源）
- 模板参考：`openspec/schemas/tdd-driven/templates/`（各阶段文档模板）
- 已归档变更参考：`openspec/changes/archive/`（历史变更的实现模式）
- 参考项目源码：`reference-projects/`（git submodule，只读）

---

## 9. 文档导航

| 文档 | 路径 | 用途 |
|------|------|------|
| AI 编码入口 | `CLAUDE.md` | 本文档 |
| AI 编码入口（镜像） | `AGENTS.md` | 指向 CLAUDE.md |
| 人读入口 | `README.md` | 项目说明（面向人类） |
| Makefile | `Makefile` | 质量检查统一入口 |
| 架构文档 | `docs/architecture.md` | 分层架构、依赖规则、领域模型 |
| 开发指南 | `docs/development.md` | 环境要求、构建运行、测试、数据库 |
| 设计文档 | `docs/design-docs/` | API 设计、组件库、集成等 |
| 用户手册 | `user-guide/` | AI 基于代码自动生成 |
| 辅助脚本 | `scripts/` | 构建启动、依赖检查等 |
| OpenSpec 配置 | `openspec/config.yaml` | schema 声明 + context + rules |
| 工作流定义 | `openspec/schemas/tdd-driven/schema.yaml` | 完整 artifact 管线定义 |
| 功能规格 | `openspec/specs/` | 当前各功能的 GIVEN/WHEN/THEN 规格 |
| 变更归档 | `openspec/changes/archive/` | 历史变更的 proposal / design / tasks / plans |
