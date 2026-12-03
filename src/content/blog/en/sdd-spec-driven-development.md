---
title: "Spec-Driven Development (SDD): A Learning Record"
description: "A systematic learning record on Spec-Driven Development: how SDD differs from Vibe Coding, the research workflow and the six core capabilities, open-source frameworks such as Spec Kit and OpenSpec, layered governance of spec files, token optimization, conflict resolution, cross-project orchestration, and the origins and rise of SDD."
pubDate: 2026-12-03
tags: ["SDD", "Spec-Driven Development", "Spec Kit", "OpenSpec", "AI Programming", "Vibe Coding", "Engineering Governance"]
category: "vibe-coding-projects"
draft: false
lang: "en"
translationKey: "sdd-spec-driven-development"
---
Hello everyone. The idea of SDD has been very popular online lately, so I have been learning about it and wanted to share the core concepts with you here. The post is organized as a series of questions: what SDD is, how it works, and how to apply it in AI Vibe Coding to solve the problems that come up during software development.

## 1. What is SDD, and How Does It Differ from Traditional Development and AI Development
![Comparison Table of Traditional Development, Ordinary AI Development, and Specification-Driven Development (SDD): Structured Requirement Sources, Driving Methods, Capability Transmission, Business and Technical Constraints, Acceptance Methods, Process Reuse, and Consistency in Delivery](/images/blog/sdd-spec-driven-development/image-1.png)


## 2. What is the Research Workflow of SDD
![SDD Research Workflow: A Complete Flow from Requirement Definition, Specification Definition, Technical Solution, Task Decomposition, Implementation to Verification, Including Feedback Loops for Validation and Controlled Specification Changes](/images/blog/sdd-spec-driven-development/image-2.png)

## 3. What Capabilities Does SDD Provide in Software Development
![SDD Six Capabilities and Outputs: SPEC, CONSTRAINTS, ACCEPTANCE, WORKFLOW, SKILL, and GOVERNANCE](/images/blog/sdd-spec-driven-development/image-3.png)

## 4. Which Open Source Frameworks Can Be Learned
### Github Spec Kit (Recommended to Start with This)
Official Website: [https://github.github.com/spec-kit/quickstart](https://github.github.com/spec-kit/quickstart)

Source Code Address: [https://github.com/github/spec-kit](https://github.com/github/spec-kit)

How to Run a Demo Project

```shell
# Install uv
brew install uv

# Install Spec Kit
uv tool install specify-cli

# Check the installation environment
specify check

# Initialize an experimental project
specify init sdd-demo

cd sdd-demo
```

Spec Kit Command Guide

![Spec Kit Command Guide: Defining Engineering Specifications, Generating Business Specifications, Clarifying Requirements, Generating Technical Solutions, Checking Specification Quality, Decomposing Tasks, Analyzing Consistency, Implementing Code and Converging Gaps](/images/blog/sdd-spec-driven-development/image-4.png)

### OpenSpec
Focuses on specification management for existing projects, requirement changes, incremental development, and change archiving. Suitable for long-term iterative business systems.

  Source Code Address: [https://github.com/Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec)

### Cucumber / Gherkin
Learn Behavior-Driven Development (BDD) to convert business requirements into executable acceptance scenarios, addressing how to prove that a feature meets the requirement.

Official Website: [https://cucumber.io/docs/gherkin/](https://cucumber.io/docs/gherkin/)

### Agent Skills
Learn how to encapsulate team development experience, operational procedures, scripts, and standards into reusable AI capabilities.

Official Website: [https://agentskills.io/home](https://agentskills.io/home)

## 5. How to Learn SDD
### Learning How to Write High-Quality Specs
How: spell out every requirement completely rather than leaving it as a one-line description. A spec should list business rules, functional requirements, non-functional requirements, the scope of the feature (what is included and what is explicitly not), and the acceptance criteria, so it becomes a single spec document.

### Learning Constraint-Driven Development
How: take a demo or real code project and lay out the files and folders that SDD needs, then manage requirements inside those folders.

Project Governance Directory:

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

File Descriptions

![Examples of Different Files Covering Different Dimensions of Constraints: Specific Terms for Architecture, Database, API, Security, and Testing Standards](/images/blog/sdd-spec-driven-development/image-5.png)

### Learning Acceptance-Driven Development
Note the concept here is that SDD is specification-driven development. Simply relying on specifications alone may not ensure that the software functions as expected after development. Therefore, BDD methods or ideas can be used to build a more complete workflow. In other words, acceptance criteria are both a specification and an expected behavior description, driving subsequent testing processes to ensure software quality.

![From Business Requirements, Business Rules to Acceptance Criteria and Automated Testing, then CI Quality Gates and Delivery Evidence](/images/blog/sdd-spec-driven-development/image-6.png)


## 6. Which Parts of the Specification Files Change Frequently During Iterations
### The Five Levels of Specification Files
![The Five Levels of Specification Files: Engineering Constitution, Architecture and Engineering Standards, System and Domain Specifications, Requirements and Change Specifications, Tasks and Execution Records](/images/blog/sdd-spec-driven-development/image-7.png)

### Frequency of Changes
![Table Comparing Specification Types, Scope, and Frequency of Changes](/images/blog/sdd-spec-driven-development/image-8.png)

![Example Clauses in L1 Engineering Constitution File Defining Team Basic Principles](/images/blog/sdd-spec-driven-development/image-9.png)

![Timing for Modifying Files at Levels 2 to 4: Architecture and Engineering Standards, System-Level and Domain-Level Specifications, Requirements and Change Specifications, Task Records](/images/blog/sdd-spec-driven-development/image-10.png)


![Example Directory Structure of L3 System-Level and Domain-Level Specifications](/images/blog/sdd-spec-driven-development/image-11.png)

![L4 Requirement Change Specifications: Creating Independent Change Directories for Each Iteration and Their Functions](/images/blog/sdd-spec-driven-development/image-12.png)

### Workflow, Skill, Templates Will Change
![Reasons and Frequency of Changes for Workflow, Skills, and Templates Files](/images/blog/sdd-spec-driven-development/image-13.png)

### Specification File Modification Permissions
![AI Read, Modify, and Human Approval Permissions Table for Various Types of Specification Files](/images/blog/sdd-spec-driven-development/image-14.png)


## 7. How Does SDD Function in Large and Complex Projects
### Complete Iteration Lifecycle of Requirements
![Complete Iteration Lifecycle of Requirements: Long-term Constraints, Current Specifications, Incremental Specifications, Design and Impact Analysis, Task Implementation, Verification and Acceptance, Merging and Archiving](/images/blog/sdd-spec-driven-development/image-15.png)

### Recommended SDD Project Directory Structure
![Recommended SDD Project Directory Structure: GOVERNANCE, SPECS, CHANGES Etc., and Their Frequency of Changes](/images/blog/sdd-spec-driven-development/image-16.png)

![ARCHIVE Archiving, SKILLS Reusable Capabilities, WORKFLOWS Processes, TEMPLATES Templates Directory Structures](/images/blog/sdd-spec-driven-development/image-17.png)

### Different Ways to Handle Various Types of Requirements in SDD
![Table Comparing How Different Types of Requirements Are Handled in SDD: Specifications, Solutions, Impact Analysis, Acceptance and Testing Requirements](/images/blog/sdd-spec-driven-development/image-18.png)


### Specification Files Should Follow Project Engineering Iterations
When multiple projects are being developed concurrently with different versions, specification documents will change frequently. These documents need to be consistent with the code. How to maintain this consistency depends on where the specification files are stored. There are three options.

![Comparison of Three Options: Specification and Code in Same Repository, Independent Specification Repository, Mixed Management](/images/blog/sdd-spec-driven-development/image-19.png)

### Establish a Common Engineering Governance Repository
This actually implies that the common engineering governance repository can build project templates, similar to some code template files needed when creating a new project. This is like building a project scaffolding.

![Directory Structure and Version Release Method of the Common Engineering Governance Repository](/images/blog/sdd-spec-driven-development/image-20.png)

### Business Project Repositories
Although these repositories contain personalized specification content for different projects and businesses, they still need governance mechanisms to update documents. Especially when using AI modifications, it is crucial to ensure the accuracy of document information.

![Structure of Business Project Repositories and GOVERNANCE.LOCK Version Locking Mechanism Example](/images/blog/sdd-spec-driven-development/image-21.png)

## 8. How to Avoid Consuming Large Token Amounts with Increasing Specification Files
### Adopt a Layered, On-Demand Loading Mechanism
![AI Context Layered, On-Demand Loading Strategy: Load by Scope Rather Than Full Read](/images/blog/sdd-spec-driven-development/image-22.png)

### Add Specification Index File
![SPEC-INDEX.YAML Specification Index File Example: Automatically Select Relevant Business Specifications Based on Code Path](/images/blog/sdd-spec-driven-development/image-23.png)

## 9. How to Resolve Conflicts in Specification File Modifications
### Adopt Change Set Mechanism
![Git Conflict and Semantic Conflict When Multiple Agents Simultaneously Modify the Same Specification File](/images/blog/sdd-spec-driven-development/image-24.png)

### Each Requirement Independently Maintains Its Own Specifications
There are two more points to note:

1. Maintain code while maintaining specification files.
2. The merged content of specifications should be consistent with the functionality of the code, otherwise there may be hallucinations or inconsistent business functions, which adds complexity.

![Change Set Mechanism: Each Requirement Independently Maintains Incremental Specifications, Merged by a Detection Engine and Inclusive in Formal Specifications](/images/blog/sdd-spec-driven-development/image-25.png)

### Use Structured Format for Incremental Specifications
This makes the specification files more flexible. Also, using appropriate file formats can help manage documents better and make them more readable.

![Example of Using YAML Structure for Incremental Specifications and Its Programmable Implementation Capabilities](/images/blog/sdd-spec-driven-development/image-26.png)

### Pitfalls of Git Conflicts and Semantic Conflicts
Git conflicts are technical issues, while semantic conflicts involve business issues, including business rules and functional intentions. These conflicts are harder to resolve, so it is not advisable to merge them casually; confirmation with business personnel or product managers should be sought.

![Difference Between Textual Git Conflicts and Semantic Conflicts, and Three-Layered Check for Specification Merging](/images/blog/sdd-spec-driven-development/image-27.png)


## 10. Is SDD Suitable for All Software Development Projects
This tests the AI Vibe Coding Agent's technical capabilities. Different tasks with varying difficulty levels require different files to be added or changed, which needs joint judgment by development personnel and AI Agents.

Especially if using AI Vibe Coding, it is likely that a project or company will have dozens of requirement changes in a day, even hundreds. This goes beyond what SDD can handle alone; more workflows and platforms need to be integrated into the development process.

![Three-Level Development Workflow: L1 Simple Changes, L2 Ordinary Requirements, L3 Major Requirements with Suggestions for Number of Files](/images/blog/sdd-spec-driven-development/image-28.png)

## 11. How to Synchronize Specification Changes Across Different Versions
It is not only about file content consistency but also business semantic consistency. Therefore, in addition to specification files, related Skills should be added to ensure the three are consistent.

![Forward Port Illustration for Multi-Version Parallel Development: Repairing from Lower Version to Subsequent Development Versions](/images/blog/sdd-spec-driven-development/image-29.png)


## 12. How to Use SDD for Large Requirements Spanning Multiple Projects and Engineering
As mentioned at the beginning, a single sentence requirement such as "Help me create an e-commerce shopping platform similar to Taobao."

This is large enough or can be further detailed: The functionality doesn't need to be complex; just login, browse products, and place orders.

In this case, requirements could be split across multiple projects based on business functions.

![Core Issues in Cross-Project Specification-Driven Development (CROSS-PROJECT SDD)](/images/blog/sdd-spec-driven-development/image-30.png)

Multi-Level Research Coordination of SDD Engineering Governance

![Business Level, System Level, and Project Level Three Layers of Specification Division and Inter-project Collaboration](/images/blog/sdd-spec-driven-development/image-31.png)

![Responsibilities for L1 Business Specifications, L2 Cross-System Collaborative Specifications, and L3 Project Specifications](/images/blog/sdd-spec-driven-development/image-32.png)

This might sound exaggerated, but large requirements spanning multiple projects do exist. However, enterprise-level engineering governance repositories are typically company-wide initiatives and are not commonly needed in most cases. The organizational structure of a company is related to its business, so the SDD or requirements for different business scenarios can vary significantly.

![Responsibilities of Enterprise-Level Engineering Governance Repositories, Cross-Project Business Solutions, and Independent Business Project Repositories](/images/blog/sdd-spec-driven-development/image-33.png)


## 13. When Did SDD Originate, and How Is It Related to the Enhancement of AI Programming Capabilities
SDD (Specification-Driven Development) is not a software engineering concept created solely by the AI era.

Its core ideas have existed in traditional software engineering for decades. However, modern SDD aimed at AI Agents began gaining widespread attention around 2025 and has become an important practice direction in AI Native software engineering.

There's an interesting phenomenon here:

As AI code generation capabilities grow stronger, software development requires stricter specifications, constraints, processes, and acceptance standards.

This might seem contradictory but actually reflects a shift in the core bottleneck of software development: from how to write code to accurately describing software, constraining implementation behavior, and validating delivery results.

![Historical Origins of SDD: Formal Methods, Contractual Design, Model-Driven Development, TDD/BDD, and Their Evolution in AI Programming Era](/images/blog/sdd-spec-driven-development/image-34.png)

### 13.1 Formal Methods: The Earliest Ideological Foundation
![Formal Methods: Describing Software Behavior Using Preconditions, Postconditions, and Business Invariants](/images/blog/sdd-spec-driven-development/image-35.png)

### 13.2 Model-Driven Development: Attempting to Automatically Generate Code
![Comparison Between Traditional MDA (Model-Driven Architecture) and AI Native SDD](/images/blog/sdd-spec-driven-development/image-36.png)

### 13.3 TDD and BDD: Direct Ideological Sources for Modern SDD
![Core Driving Objects of TDD, BDD, DDD, MDD, CONTRACT-FIRST, and SDD](/images/blog/sdd-spec-driven-development/image-37.png)

### 13.4 When Did SDD Really Take Off?
![Timeline of SDD's Rise: Notable Events Such as Vibe Coding, AWS Kiro, Github Spec Kit](/images/blog/sdd-spec-driven-development/image-38.png)

### 13.5 The Relationship Between Vibe Coding and SDD
This actually implies that the complexity in software development still exists. Although AI programming makes functionality implementation faster and better, it seems to lower the perceived difficulty of software development. However, from a human perspective, understanding software engineering is still quite complex.

![Comparison Between Vibe Coding and Specification-Driven Development](/images/blog/sdd-spec-driven-development/image-39.png)

### 13.6 Why Stronger AI Programming Capabilities Actually Drive SDD
![Evolution of AI Programming Capabilities: From Code Completion to Conversational Programming, Multi-Agent Collaborative Development](/images/blog/sdd-spec-driven-development/image-40.png) 

![AI's Higher Autonomy and Larger Impact Range on Errors](/images/blog/sdd-spec-driven-development/image-41.png)

![Reducing the Cost of Specification Writing with AI: Comparison Between Traditional R&D and AI Native R&D Work Content](/images/blog/sdd-spec-driven-development/image-42.png)

My additional understanding is that both specification-driven development and behavior-driven, test-driven development share a core concept: "Documentation as Code, Code as Documentation." In the era of widespread AI programming, this concept becomes particularly important. Previously, many people complained about others not writing documentation because they themselves were in the habit of not doing so; maintaining documentation was as costly as maintaining code. With the ease of producing code, maintaining documentation naturally became easier.

There should be more practices and new ideas related to SDD in the future. Thank you for reading this article, and I will continue to learn and implement SDD practices.
