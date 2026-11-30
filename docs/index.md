# OI Tricks Wiki 新成员上手指南

欢迎加入 OI Tricks Wiki！本文档会带你从零开始，完成从「申请加入」到「成功提交第一篇内容」的全过程。

全程只需要浏览器和 GitHub 账号，**不需要安装任何软件**。

- 仓库地址：https://github.com/wfls-oi-tricks/oi-tricks-wiki
- 网站地址：https://wfls-oi-tricks.github.io/oi-tricks-wiki/

---

## 目录

1. [准备工作：注册 GitHub 账号](#一准备工作注册-github-账号)
2. [申请加入组织](#二申请加入组织)
3. [接受邀请](#三接受邀请)
4. [找到仓库](#四找到仓库)
5. [编辑已有页面](#五编辑已有页面)
6. [新建页面](#六新建页面)
7. [上传图片](#七上传图片)
8. [提交 Pull Request](#八提交-pull-request)
9. [等待审核与合并](#九等待审核与合并)
10. [Markdown 常用语法](#十markdown-常用语法)
11. [注意事项](#十一注意事项)
12. [常见问题](#十二常见问题)

---

## 一、准备工作：注册 GitHub 账号

如果你还没有 GitHub 账号：

1. 打开 https://github.com/signup
2. 填写邮箱、密码、用户名，完成验证
3. 建议绑定邮箱并验证，方便接收通知

请记住你的 **GitHub 用户名**，申请加入时需要提供给管理员。

---

## 二、申请加入组织

本 Wiki 托管在 GitHub 组织 `wfls-oi-tricks` 下，需要先加入组织才能编辑。

### 你需要做的

把以下信息发给管理员（群主/负责人）：

- 你的 **GitHub 用户名**（不是昵称，是登录用的那个）
- 一句简单说明，例如：「我想参与 OI Tricks Wiki 编辑」

### 管理员会做的

管理员会在组织里邀请你，你会收到一封 GitHub 发来的邀请邮件，或在 GitHub 通知里看到邀请。

---

## 三、接受邀请

收到邀请后，有两种方式接受：

### 方式 A：通过邮件

1. 打开 GitHub 发来的邀请邮件
2. 点击邮件里的 **Join @wfls-oi-tricks** 按钮
3. 在打开的页面点 **Accept invitation**

### 方式 B：通过 GitHub 网页

1. 登录 GitHub
2. 打开 https://github.com/wfls-oi-tricks
3. 页面顶部会出现邀请提示，点 **View invitation**
4. 点 **Accept invitation**

> 邀请链接有效期 **7 天**，过期需要让管理员重新邀请。

接受后，你就正式成为组织成员了。

---

## 四、找到仓库

1. 登录 GitHub
2. 打开 https://github.com/wfls-oi-tricks/oi-tricks-wiki
3. 点右上角 **Star** 和 **Watch**（选 All Activity 或 Custom → Pull requests），方便以后收到更新通知

仓库主目录结构：

```text
oi-tricks-wiki/
├─ docs/              ← 所有页面内容都在这里
│  ├─ index.md        ← 首页
│  └─ ...
├─ .github/
│  └─ workflows/
│     └─ deploy.yml   ← 自动部署配置（不要改）
└─ mkdocs.yml         ← 站点配置（普通成员不要改）
```

你日常只需要操作 `docs/` 目录。

---

## 五、编辑已有页面

1. 进入 `docs/` 目录
2. 点击要编辑的 `.md` 文件（例如 `index.md`）
3. 点右上角的铅笔图标 ✏️ 进入编辑
4. 用 Markdown 修改内容
5. 滚动到页面底部，填写提交信息
6. 选择 **Create a new branch for this commit and start a pull request**
7. 点 **Propose changes**
8. 在下一页点 **Create pull request**
9. 等待审核合并

合并后网站会自动更新，通常 1–2 分钟生效。

> **不要**选择直接提交到 `main` 分支，一律走 Pull Request。

---

## 六、新建页面

1. 进入 `docs/` 目录
2. 点右上角 **Add file → Create new file**
3. 文件名规则：
   - 用英文小写
   - 单词之间用连字符 `-`
   - 以 `.md` 结尾
   - 例如：`number-theory.md`、`graph-shortest-path.md`
4. 第一行写页面标题：

```markdown
# 数论技巧

正文从这里开始……
```

5. 提交方式同「编辑已有页面」：新建分支、开 Pull Request

> **关于导航**：新页面需要有人在 `mkdocs.yml` 的 `nav` 里加一行，才会出现在侧边栏。普通成员不需要改 `mkdocs.yml`，在 PR 描述里写一句「请帮忙把新页面加入导航，路径 docs/number-theory.md」即可。

---

## 七、上传图片

1. 在网页编辑状态下，直接把图片拖进编辑框
2. GitHub 会自动上传并插入链接
3. 建议把图片统一放在 `docs/images/` 目录下，命名用英文，例如 `sieve-example.png`
4. 引用写法：

```markdown
![埃氏筛示意图](images/sieve-example.png)
```

---

## 八、提交 Pull Request

前面编辑完成后，提交时选择 **Create a new branch for this commit and start a pull request**，会自动帮你：

1. 新建一个分支（分支名可以自己改，建议用 `edit-xxx` 或 `add-xxx`）
2. 把你的修改提交到该分支
3. 打开一个 Pull Request 页面

在 Pull Request 页面：

- **标题**：写清楚改了什么，例如「补充数论-欧拉函数内容」
- **描述**：简单说明修改内容，如果是新页面，注明「请帮忙加导航」
- 点 **Create pull request** 完成

---

## 九、等待审核与合并

提交 PR 后：

1. 管理员会收到通知，查看你的修改
2. 如果没问题，管理员点 **Merge pull request → Confirm merge** 合并
3. 合并后 GitHub Actions 自动构建部署
4. 约 1–2 分钟后，网站更新

如果管理员在 PR 里留了评论或要求修改：

1. 回到 PR 页面
2. 在你的分支上继续编辑（在 PR 的 **Files changed** 页面可以直接改，或回到 `docs/` 下重新编辑同一文件）
3. 修改会自动追加到这个 PR 里
4. 修改完在 PR 里回复「已修改」，等待再次审核

---

## 十、Markdown 常用语法

### 标题

```markdown
# 一级标题
## 二级标题
### 三级标题
```

### 强调

```markdown
**加粗**
*斜体*
`行内代码`
```

### 列表

```markdown
- 无序列表项
- 第二项

1. 有序列表项
2. 第二项
```

### 链接

```markdown
[链接文字](https://example.com)
```

### 图片

```markdown
![图片说明](images/example.png)
```

### 代码块

用三个反引号包裹，并在开头注明语言：

````markdown
```cpp
for (int i = 1; i <= n; ++i) {
    // ...
}
```
````

### 数学公式

行内公式用 `$...$`：

```markdown
时间复杂度为 $O(n \log n)$。
```

块级公式用 `$$...$$`：

```markdown
$$
\sum_{i=1}^{n} a_i
$$
```

### 表格

```markdown
| 算法 | 时间复杂度 |
| :--- | :--- |
| 埃氏筛 | $O(n \log \log n)$ |
| 线性筛 | $O(n)$ |
```

### 提示框

```markdown
!!! note "提示"
    这是一个提示框。

!!! warning "注意"
    这是一个警告框。
```

---

## 十一、注意事项

1. **不要直接改 `main` 分支**，一律新建分支 + Pull Request。
2. **不要修改 `mkdocs.yml`**，除非你明确负责导航维护。YAML 缩进写错会导致整站构建失败。
3. **不要使用 `git push --force`**，会覆盖别人的内容。
4. **每人尽量负责自己的页面文件**，减少多人同时改同一个 `.md` 的情况。
5. **提交说明写清楚**改了什么，方便审核。
6. **新页面记得在 PR 里说明**需要加导航。
7. 合并后如果网站没更新，等 1–2 分钟，或按 `Ctrl + F5` 强制刷新。

---

## 十二、常见问题

### Q1：我看不到 `docs/` 目录怎么办？

确认你已经接受了组织邀请。如果还是看不到，联系管理员确认你的仓库权限是否为 **Write**。

### Q2：提交 PR 后显示冲突怎么办？

说明有人同时改了同一个文件。在 PR 页面按 GitHub 提示解决冲突，或联系管理员协助。

### Q3：网站没更新怎么办？

1. 去仓库 **Actions** 页面看最新运行是否变绿
2. 绿色：等 1–2 分钟，或强制刷新
3. 红色：构建失败，把报错截图发给管理员

### Q4：新页面建好了，但侧边栏没有怎么办？

需要在 `mkdocs.yml` 的 `nav` 里加一行。普通成员不用改，在 PR 里注明路径，由维护者统一添加。

### Q5：我可以本地用 Git 编辑吗？

可以。熟悉 Git 的成员可以 `git clone` 仓库，本地编辑后 push 分支、开 PR。但对大多数成员来说，网页编辑已经足够，无需安装任何软件。

### Q6：公式为什么显示成 `$...$` 原文？

公式渲染依赖 MathJax 配置，如果整站都没渲染，说明构建配置有问题，联系管理员。如果只有某个页面不渲染，检查公式是否写在了代码块里。

---

## 一句话流程总结

> 接受组织邀请 → 进仓库 `docs/` → 找文件或用 **Add file** 新建 → 铅笔图标编辑 → 新建分支开 PR → 管理员合并 → 网站自动更新。

有问题随时在群里问，祝编写愉快！
