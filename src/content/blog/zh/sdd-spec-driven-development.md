---
title: "规格驱动开发 SDD 学习记录"
description: "一次对 Spec-Driven Development 的系统学习记录：SDD 与 Vibe Coding 的区别、研发工作流与六大能力、Spec Kit 与 OpenSpec 等开源框架、规格文件分层治理、Token 优化、冲突解决、跨项目编排，以及 SDD 的起源与兴起脉络。"
pubDate: 2026-12-03
tags: ["SDD", "规格驱动开发", "Spec Kit", "OpenSpec", "AI编程", "Vibe Coding", "工程治理"]
category: "vibe-coding-projects"
draft: false
lang: "zh"
translationKey: "sdd-spec-driven-development"
---
大家好，最近网上很火的SDD的概念很火，我也准备学习下，这里跟大家分享下SDD的一些概念和相关内容，以下是通过一些问题来了解SDD的运作方式，以及如何运用其技术在AI Vibe Coding方面解决软件研发过程中遇到的问题。

## 一、什么是SDD，与传统开发和AI开发有什么区别
![传统开发、普通 AI 开发与 SDD 规格驱动开发的对比表：结构化需求来源、驱动方式、能力传递、业务与技术约束、验收方式、过程复用与交付一致性](/images/blog/sdd-spec-driven-development/image-1.png)


## 二、SDD的研发工作流是怎么样的
![SDD 研发工作流：从需求定义、规格定义、技术方案、任务拆解、实现到验证的完整流程，含验证反馈与受控规格变更回路](/images/blog/sdd-spec-driven-development/image-2.png)

## 三、SDD在软件研发过程中可以提供哪些能力
![SDD 六种能力及产出物：SPEC、CONSTRAINTS、ACCEPTANCE、WORKFLOW、SKILL 与 GOVERNANCE](/images/blog/sdd-spec-driven-development/image-3.png)

## 四、有哪些开源框架可以学习
### Github Spec Kit（建议首先学习它）
官网： [https://github.github.com/spec-kit/quickstart](https://github.github.com/spec-kit/quickstart)

源码地址 [https://github.com/github/spec-kit](https://github.com/github/spec-kit)

如何运行一个demo工程

```shell
# 安装 uv
brew install uv

# 安装 Spec Kit
uv tool install specify-cli

# 检查安装环境
specify check

# 初始化实验项目
specify init sdd-demo

cd sdd-demo
```

spec kit的命令指南

![Spec Kit 命令指南：制定工程规范、生成业务规格、澄清需求、生成技术方案、检查规格质量、拆解任务、分析一致性、实现代码与收敛差距](/images/blog/sdd-spec-driven-development/image-4.png)

### OpenSpec
重点关注已有项目的规格管理、需求变更、增量开发及变更归档。适合长期迭代的业务系统

  源码地址 [https://github.com/Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec)

### Cucumber / Gherkin
学习行为驱动开发（BDD），将业务需求转换为可执行的验收场景，解决如何证明功能符合需求的问题

官方网站 [https://cucumber.io/docs/gherkin/](https://cucumber.io/docs/gherkin/)

### Agent Skills
学习如何将团队的开发经验、操作流程、脚本和规范封装成可复用的 AI 能力。

官方网站 [https://agentskills.io/home](https://agentskills.io/home)

## 五、怎么学习SDD
### 学习如何编写高质量Spec
要怎么做：就是尽量把一句话需求描述完整，把业务规则，功能需求，非功能需求，功能范围（实现什么，不实现什么），验收标准（验收内容）这些内容一一列出来，形成一个规格文档

### 学习如何约束驱动开发
要怎么做：通过一个demo工程或者一个代码项目，在项目里构建SDD需要的一些文件和文件夹，在文件夹里管理需求

工程治理目录如下：

```shell
project/
├── AGENTS.md
├── governance/
│   ├── constitution.md
│   ├── architecture.md
│   ├── coding-standard.md
│   ├── database-standard.md
│   ├── api-standard.md
│   ├── security-standard.md
│   └── testing-standard.md
├── specs/
│   └── 001-battery-management/
│       ├── spec.md
│       ├── design.md
│       ├── tasks.md
│       ├── acceptance.md
│       └── traceability.yaml
├── templates/
│   ├── spec-template.md
│   ├── design-template.md
│   └── acceptance-template.md
├── workflows/
│   ├── feature-development.yaml
│   ├── bug-fix.yaml
│   └── release.yaml
├── skills/
│   ├── spec-generation/
│   ├── backend-development/
│   ├── frontend-development/
│   ├── code-review/
│   └── acceptance-testing/
├── services/
├── frontend/
├── tests/
└── .github/workflows/
```

文件说明

![不同文件负责不同维度的约束示例：架构、数据库、API、安全、测试规范的具体约束条款](/images/blog/sdd-spec-driven-development/image-5.png)

### 学习如何验收驱动开发
这里要注意一个概念，就是SDD是规格驱动开发，那么仅仅靠规格内容很难保证开发完成后软件功能是否符合预期，所以这里要借助BDD的一些方法或者思想来构建一个相对完整的工作流。也就是说验收标准是一种规格，也是一种预期行为描述，这样可以驱动后续的测试流程来保障软件质量。

![从业务需求、业务规则到验收标准与自动化测试，再到 CI 质量门禁与交付证据的衔接关系](/images/blog/sdd-spec-driven-development/image-6.png)


## 六、规格文件在迭代过程中哪些会经常变哪些不会
### 规格文件的5个层级
![规格文件的 5 个层级：工程宪法、架构与工程规范、系统与领域规格、需求与变更规格、任务与执行记录](/images/blog/sdd-spec-driven-development/image-7.png)

### 变更频率说明
![规格类型、作用范围与变更频率对照表](/images/blog/sdd-spec-driven-development/image-8.png)

![L1 工程宪法文件说明：定义团队基本原则的示例条款](/images/blog/sdd-spec-driven-development/image-9.png)

![L2 架构与工程规范文件说明及各文件的修改时机](/images/blog/sdd-spec-driven-development/image-10.png)


![L3 系统级与领域级规格的目录结构示例](/images/blog/sdd-spec-driven-development/image-11.png)


![L4 需求变更规格：每次迭代创建独立变更目录及各文件作用](/images/blog/sdd-spec-driven-development/image-12.png)

### Workflow,Skill,模板会不会变化
![Workflow、Skill、模板等文件的变更原因与变更频率](/images/blog/sdd-spec-driven-development/image-13.png)

### 规格文件修改权限说明
![AI 对各类规格文件的读取、修改与人工审批权限说明表](/images/blog/sdd-spec-driven-development/image-14.png)


## 七、在大型复杂项目中SDD如何发挥作用
### 完整的需求迭代生命周期
![完整的需求迭代生命周期：长期约束、当前规格、增量规格、设计与影响分析、任务实现、验证验收、合并归档](/images/blog/sdd-spec-driven-development/image-15.png)

### 完整的SDD工程目录推荐
![完整的 SDD 工程目录推荐：GOVERNANCE、SPECS、CHANGES 等目录及变更频率](/images/blog/sdd-spec-driven-development/image-16.png)

![ARCHIVE 归档、SKILLS 可复用能力、WORKFLOWS 流程与 TEMPLATES 模板目录结构](/images/blog/sdd-spec-driven-development/image-17.png)

### 不同类型的需求SDD的处理方式
![不同类型需求对应的 SDD 处理方式对照表：规格、方案、影响分析、验收与测试的不同要求](/images/blog/sdd-spec-driven-development/image-18.png)


### 规格文件尽量跟着项目工程迭代
多工程，多版本并行迭代的时候，规格文档也会频繁变更，规格文档需要和代码保持一致，如何保持一致，就看规格文件的存储位置，这里有三种方案可选。

![规格与代码同仓库、规格独立仓库、混合管理三种方案对比](/images/blog/sdd-spec-driven-development/image-19.png)

### 建立公共工程治理仓库
这里其实隐含了一种能力，就是这个公共工程治理仓库里可以构建项目模板，类似于首次创建工程的时候需要的一些代码模板文件，相当于构建一个项目脚手架

![公共工程治理仓库的目录结构与版本发布方式](/images/blog/sdd-spec-driven-development/image-20.png)

### 业务项目仓库
这里看上去就是不同项目，不同业务的一些个性化的规格内容，但是仍然需要工程治理机制来更新文档，尤其是通过AI修改的时候尽量要保证文档信息的准确性

![业务项目仓库结构与 GOVERNANCE.LOCK 版本锁定机制示例](/images/blog/sdd-spec-driven-development/image-21.png)

## 八、规格文件越来越多，如何避免消耗大量Token
### 采用分层按需加载的机制
![AI 上下文分层按需加载策略：按加载范围而非全量读取](/images/blog/sdd-spec-driven-development/image-22.png)

### 增加规格索引文件
![SPEC-INDEX.YAML 规格索引文件示例：按代码路径自动选择相关业务规格](/images/blog/sdd-spec-driven-development/image-23.png)

## 九、规格文件修改产生冲突如何解决
### 采用Change Set机制
![多个 Agent 同时修改同一规格文件产生 GIT 冲突与业务语义冲突](/images/blog/sdd-spec-driven-development/image-24.png)

### 每个需求独立维护规格文件
这里需要说明的还有两点

1. 维护代码的同时需要维护规格文件
2. 规格文件的合并内容要和代码功能一致，否则可能就会出现幻觉或者业务功能不一致，这也是新增的复杂度

![Change Set 机制：各需求独立维护增量规格，经合并引擎检测后合入正式规格](/images/blog/sdd-spec-driven-development/image-25.png)

### 增量规格使用结构化格式
这种方式看上去，可以让规格文件更灵活一点，另外也说明采用合适的文件格式可以让文档更好管理，更可读

![增量规格使用 YAML 结构化格式示例及可程序化实现的能力](/images/blog/sdd-spec-driven-development/image-26.png)

### Git冲突和业务语义冲突的坑
git的冲突可以理解为文件变更的技术上的冲突，业务语义冲突则是业务上的冲突，甚至包括业务规则，功能意图的冲突，这种冲突更难合并，所以实际操作的时候不可以随意合并，应该要跟业务人员或者产品人员确认。

![GIT 文本冲突与业务语义冲突的区别，以及规格合并的三层检查](/images/blog/sdd-spec-driven-development/image-27.png)


## 十、是否所有软件研发项目都适合SDD开发
这里就考验AI Vibe Coding Agent的技术实力了，不同需求难度的任务，需要增量变更或者新增的文件不一样，那么就需要研发人员和AI Agent一起判断了。

更特别的是如果已经在用AI Vibe Coding了，那大概率某个项目或者公司一天都会有十几个需求变更，甚至上百个，那这个就不仅仅是SDD能搞定的事情了，还需要结合项目管理平台，增加更多的workflow和平台来实现研发瀑布流。

![三级研发工作流：L1 简单变更、L2 普通需求、L3 重大需求的产物与文件数量建议](/images/blog/sdd-spec-driven-development/image-28.png)

## 十一、不同版本之间如何同步规格变更
这里需要说明的一点是，不仅仅是文件内容一致，文件的业务语义一致，还有代码功能更要一致，所以如果仅仅靠规格文件应该化不够，需要增加相关的Skills，来保证三者一致。

![多版本并行开发时，修复从低版本向后续开发版本传播的 Forward Port 示意](/images/blog/sdd-spec-driven-development/image-29.png)


## 十二、大需求，跨项目，跨工程的场景，如何使用SDD
就像一开头所说的那样，一句话需求，比如：帮我参考下淘宝网的电商购物交易平台做一个类似的。

那这个应该就足够大了，或者细化点：功能不用多复杂，能登录，能看商品，可以下单就行了。

那这样其实按照领域或者业务功能划分都差不多要分几个工程了。

![跨项目规格驱动开发（CROSS-PROJECT SDD）需要解决的核心问题](/images/blog/sdd-spec-driven-development/image-30.png)

多层级研发编排SDD工程治理

![业务级、系统级、工程级三层规格划分及工程间协作关系](/images/blog/sdd-spec-driven-development/image-31.png)

![L1 业务规格、L2 跨系统协同规格、L3 工程规格的负责内容与维护主体](/images/blog/sdd-spec-driven-development/image-32.png)

这里可能说的有点夸张，跨项目，跨工程的大需求确实存在，但是企业级别的工程治理仓库算是整个公司层面的事情，大部分情况下应该用不到，公司的组织架构跟业务相关，不同的业务场景下的SDD或者要求还是不一太一样。这里就不展开了，如果真遇到了，那应该也有办法治理。

![企业级工程治理、跨项目业务解决方案与独立业务工程三类仓库的职责划分](/images/blog/sdd-spec-driven-development/image-33.png)


## 十三、SDD的起源，什么时候火起来的，跟AI编程的能力提升有什么关系
SDD（Spec-Driven Development，规格驱动开发）并不是一个完全由 AI 时代创造出来的软件工程思想。

它背后的核心思想，在传统软件工程领域已经存在几十年。但是，现代意义上面向 AI Agent 的 SDD，在 2025 年开始受到广泛关注，并逐渐成为 AI Native 软件工程的重要实践方向。

这里有一个非常有意思的现象：

AI 的代码生成能力越来越强，软件研发反而越来越需要严格的规格、约束、流程和验收标准。

这看起来是矛盾的，实际上是软件研发的核心瓶颈正在发生转移：从如何编写代码，转变为如何准确描述软件、约束实现行为、验证交付结果。

![SDD 的历史起源：形式化方法、契约式设计、模型驱动开发、TDD/BDD 与 AI 编程时代的演进](/images/blog/sdd-spec-driven-development/image-34.png)

### 13.1 形式化方法：最早的思想基础
![形式化方法：用前置条件、后置条件和业务不变量描述软件行为](/images/blog/sdd-spec-driven-development/image-35.png)

### 13.2 模型驱动开发：尝试让代码自动生成
![传统模型驱动开发 MDA 与 AI Native SDD 的对比](/images/blog/sdd-spec-driven-development/image-36.png)

### 13.3 TDD、BDD：现代 SDD 的直接思想来源
![TDD、BDD、DDD、MDD、CONTRACT-FIRST 与 SDD 各自的核心驱动对象对比](/images/blog/sdd-spec-driven-development/image-37.png)

### 13.4 SDD 什么时候真正火起来的
![SDD 兴起的时间线：Vibe Coding、AWS Kiro、Github Spec Kit 等标志性事件](/images/blog/sdd-spec-driven-development/image-38.png)

### 13.5 Vibe Coding 与 SDD 的关系
这里其实隐藏的一种含义就是说，软件研发的复杂度还是存在的，尽管AI 编程让功能实现更快，更好，看上去软件研发的难度降低了，但是对于软件工程本身的理解从人的角度来看还是比较复杂的。

![Vibe Coding 与 Spec-Driven Development 的对比](/images/blog/sdd-spec-driven-development/image-39.png)

### 13.6 AI 编程能力的提升，为什么反而推动了 SDD
![AI 编程能力演进：从代码补全、对话式编程到多 Agent 研发协作](/images/blog/sdd-spec-driven-development/image-40.png) 


![AI 自主性越高，错误影响范围越大的示意](/images/blog/sdd-spec-driven-development/image-41.png)


![AI 让规格编写成本下降：传统研发与 AI Native 研发的工作内容对比](/images/blog/sdd-spec-driven-development/image-42.png)


这里我的一个另外的理解规格驱动和行为驱动，测试驱动等背后都有一个核心理念就是：文档即代码，代码即文档，那么在AI 编程盛行的时代下，这个理念尤其重要，以前很多人都吐槽别人不写文档，自己习惯不写文档，因为文档维护代价与维护代码的代价一样大，代码产出已经变得比较容易的情况下，文档维护自然也变得很容易了。

关于SDD后续应该还有很多实践和新的思想出现，感谢阅读本文，我也会继续学习并落地SDD实践。
