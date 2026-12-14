# Reflect Open 源码评估与个人 Fork 维护方案

2026-12-14 · 面向 macOS 个人使用 · [个人 Fork](https://github.com/ZackYJz/reflect-open) · [上游快照](https://github.com/team-reflect/reflect-open/tree/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8)

**Reflect Personal 第一阶段专注设计语言与基础体验。** 打开就能写今天的日记，记录时不用先整理，回看时能顺着双链找到上下文，轻量待办随手可记。以独立运行的上游原版为体验基线，观察具体的不便，再决定改哪些地方。Database、看板和通用插件平台暂不排期。

## 设计方向与体验验收

### P0 · 建立一致的视觉语言

先对同一组真实长度的中文内容录下原版表现。对照浅色与深色、紧凑窗口与宽屏，检查今天的日记、普通笔记、反链区、Tasks、全局搜索五处。每一轮只变更一类设计变量，保留同窗口大小和同内容的前后截图。

| 维度 | 设计重点 | 验收时观察什么 |
|---|---|---|
| 字体和排版 | 中英混排、数字、标点、字重、标题层级、行高和段距 | 连续阅读长段落时不拥挤。标题和正文能快速区分。混排列表的基线、复选框和插入光标对齐 |
| 阅读区域 | 正文最大宽度、左右留白、侧栏宽度、反链与正文的间距 | 打开侧栏时正文仍可读。窄窗口不遮住输入区域。宽屏中长句不会横跨整个窗口 |
| 色彩 | 分别定义正文、次要信息、分隔、链接、选中、键盘焦点和警告色 | 明暗两套模式下都能区分焦点、悬停与选中。链接和任务状态还有文字、图标或形状提示 |
| 组件 | 统一图标尺寸与线宽、菜单行高、圆角、边框和阴影 | 日记、搜索和任务使用相同交互时给出相同反馈。菜单不会挡住正在编辑的行 |
| 动效 | 控制侧栏、折叠、导航过渡，尊重减少动态效果偏好 | 连续切换时不延迟输入、跳光标或丢失滚动位置。关闭动效后功能仍清晰 |
| 个性化 | 先复用内置排版选项，再按实测需求开放本机样式覆盖 | 一键恢复默认，损坏的样式不会妨碍启动。不自动加载同步目录里的第三方 CSS |

参考 Craft 的长文阅读、Linear 的控件反馈、Bear 的书写专注感和 Things 3 的任务操作。保留 Reflect 的日记入口与简洁导航。Notion 的结构化视图只供未来评估。

### P1 · 保护书写的连续性

- **输入与光标**。拼音候选未确认时按空格、回车和方向键，检查是否误触补全、插入换行或移动任务。候选确认后再输入英文、括号和双链，检查光标与文本是否一致。
- **列表与撤销**。测试段落和嵌套列表之间的回车、Tab、Shift+Tab、退格、跨行选择。粘贴带缩进的多行文字，撤销和重做后重新打开，核对源文件。
- **即时渲染**。在加粗、行内代码、链接及日期边界左右移动，检查标记显隐是否导致行高变化或光标跳动。斜杠菜单和快捷键应能用 Escape 退出并回到原插入点。
- **图片与恢复**。测试拖放、剪贴板、预览、缩放和删除后的撤销。切换笔记、前进后退、休眠唤醒及重启时检查未保存正文和滚动位置。

#### TODO · 在今日日记中接续任务（Daily Tasks，待开发）

- [ ] 圆形任务支持 `TODO → DOING → DONE`，可用快捷键切换。将状态保存在原笔记的 Markdown 中，重启或重建索引后仍能识别。方形清单保持原样。
- [ ] 在今日日记正文下方、反向链接上方显示「进行中」和「今日待办」。跨日保留全库的 DOING，今日待办只收明确于今天到期的未完成任务。同一任务只显示一次，优先归入「进行中」。隐藏空分组，两组都为空时隐藏整个区域。
- [ ] 每项显示来源，可跳回原笔记。在日记中勾选完成时，通过现有任务写入流程更新原文，同步刷新 Tasks，不在今日日记中复制任务。

**跨日验收**　昨天的日记里留一项 DOING 和一项无日期 TODO，在普通笔记里再建一项今天到期的任务。今天打开日记，应看到前一项 DOING 和今天到期的任务。无日期 TODO 仍能在 Tasks 找到。勾选两项后，确认任务区自动收起，只有两处原文的任务状态变化，今日日记正文不变。

### P2 · 用一条日常路径验收

1. 打开应用，直接在今日写下“与 [[设计复盘]] 确认中文排版”。上下滚动浏览其他空日期，核对没有多余文件生成。
2. 用键盘选择双链候选、预览并跳转。在目标页反链中找到原句，返回后继续在刚才的位置输入。检查是否需要额外点击。
3. 在同一篇日记加入普通清单和一个圆形 TODO。在 Tasks 中完成后回到日记，核对只有目标行变化。昨天未定期的任务应仍可找到。
4. 用 ⌘K 搜索中文片段、项目名和别名，再用键盘切回最近打开的笔记。分别记录按键数、焦点丢失、错误结果和等待时间。
5. 把发现按数据丢失或误写、输入中断、重复操作、视觉不一致排序。同一问题若出现在多处，先排查共享编辑器、主题变量和通用组件。没有复现的疑点单独标为待验证。

每项改动都记录复现环境、原版行为、目标行为、涉及的共享实现和回归样例。视觉调整先检查 design-system 和 apps/web/src/styles，优先在独立样式文件中覆盖语义变量。避免把组件复制到个人目录后各自维护。确认问题源于 Meowdown 时先查对应版本和上游修复。

### P3 · 暂缓的扩展

当反复出现标签与搜索无法解决的具体整理需求时，再评估属性、表格和看板。插件平台、复杂查询和额外 AI 能力也按实际使用决定。第 5 节保留早期技术调研，供将来参考。第 7 节与项目板有关的验收项届时再启用。

### 当前运行基线 · 2026-12-14

已从上游提交 `6c5f0dfc` 独立编译并启动 **Reflect Personal**，版本显示为 0.23.0-beta.2。本机安装包已换用 A10 图标，编辑体验沿用原版。下表记录本机 Personal 构建的隔离配置。当前 `dev` 分支只纳入了 A10 图标和开发版图标路径，直接构建该分支仍使用 Reflect Dev 的身份。

| 项目 | Personal 实际配置 |
|---|---|
| 应用 | `~/Applications/Reflect Personal.app`，Apple Silicon，本机临时签名，最低 macOS 13，未做 Apple 公证 |
| 身份与深链 | `com.zackyjz.reflect.personal`，仅注册 `reflect-personal://`。原有 `reflect://` 仍归官方版 |
| 独立图谱 | `~/Library/Application Support/reflect-personal/Personal Notes`。启动时已在窗口核对该库与当天日记，没有导入原图谱 |
| 设置与密钥 | 独立的 reflect-personal 配置目录和钥匙串服务名。未复制原版凭据 |
| 系统集成 | 本次关闭官方更新适配器，不接管官方浏览器剪藏宿主，不声明官方 iCloud 容器，不启用图谱同步。Agent Skill 使用独立名称前缀 |
| 验证 | pnpm check 通过，深链、设置和图谱会话 4 个文件共 101 项测试通过，应用严格签名校验通过。启动前后对照的原版应用文件、设置、最近图谱、剪藏指向及相关宿主清单未改变。尚未做完整输入体验和真实同步验收 |

**隔离范围**：应用默认使用各自的数据。文件选择器仍可手动打开其他目录。体验阶段不要在两个应用中选择同一图谱。测试库位于本机，没有云端备份。

**复现本机个人版**时，从本机 `~/Documents/Codex/2026-12-14/new-chat/outputs/` 选择一份补丁。补丁未纳入仓库。基于含 A10 的 `dev` 使用 `Reflect-Personal-isolation.patch`。基于未改动的 `6c5f0dfc` 使用含图标的 `Reflect-Personal.patch`。两者不要叠加。只在独立源码副本中先用 `git apply --check` 检查，再用 `git apply` 应用所选补丁。用 Node 24、pnpm 12.26.0、Rust 1.100.0、CMake 和 Xcode 运行下列命令。补丁改的是开发覆盖文件，直接套用正式版配置会失去隔离。建议在无文件同步的本地目录打包，避免 Finder 附加属性妨碍签名。实际安装包已在临时目录去除附加属性后重新本地签名并验证。

```sh
pnpm install --frozen-lockfile
pnpm --filter @reflect/tauri sidecar
MACOSX_DEPLOYMENT_TARGET=13.0 VITE_OFFICIAL_UPDATES=0 pnpm --filter @reflect/tauri exec tauri build --config tauri.dev.conf.json --bundles app
```


## 1. 版本和证据范围

| 项目 | 核验结果 |
|---|---|
| 本地目录 | `~/codex_default/reflect-open`，完整提交历史，初始仅跟踪 master |
| 远端 | origin 为 ZackYJz/reflect-open，upstream 为 team-reflect/reflect-open。公开 Fork，代码与个人笔记必须分开放 |
| 基线 | 本地 master、origin/master、upstream/master 都为 `6c5f0dfc`，比 v0.23.0-beta.2 多一次依赖更新 |
| 稳定版差异 | [v0.22.0 之后的 7 个提交](https://github.com/team-reflect/reflect-open/compare/v0.22.0...6c5f0dfc) 含快捷键分组搜索、隐藏选区 AI 按钮、新 AI 模型及依赖升级。下载稳定版可能看不到这些入口 |
| 评估方法 | 阅读产品入口、共享逻辑、Rust 存储、测试用例、发布配置及最近 200 个非合并提交。统计到 344 个 .test.ts、175 个 .test.tsx 文件。仅独立运行头部合并测试，未构建或实机同步，测试文件数不能代表通过率 |

下文“完整”表示常用路径有实现和相应测试或明确的落盘逻辑。“有限”表示有入口但范围受限。“缺口”表示在本次快照的产品入口和实现中未找到。风险项会注明触发条件，未经复现的推断不列为已知故障。源码链接固定到本次提交。

## 2. 每天使用时会遇到什么

### 2.1 日记、编辑和收集

| 能力 | 实现程度与日常行为 | 边界和建议 |
|---|---|---|
| 日记流 · 完整 | 启动定位今天，可连续滚动、跳日期、恢复滚动位置。跨午夜、休眠后唤醒和跨年跳转都有处理。日期标记来自有内容的日记 | 文件首次写入才创建。翻过十天空白日记不应生成十个文件。日记模板不能挂在渲染或滚动事件上 |
| 编辑 · 完整 | Meowdown 编辑器支持格式工具、列表、链接、附件和斜杠菜单。Markdown 标记可隐藏、仅光标附近显示或常显。支持首行圆点、标题后圆点、文字大小、全宽与拼写检查 | 想减少大纲感，先关闭两项自动圆点。中文输入需在 macOS WebView 验证候选词回车、撤销及双链补全。上游刚修过 Safari 输入法组合态 |
| 模板 · 有限 | templates/ 下的 Markdown 可创建、编辑、插入及移入废纸篓。插入取正文，作为一次可撤销的编辑。模板与普通笔记分开索引 | 自动套用日记模板、日期变量仍在开放问题中。先用手动模板，避免快捷收集先于编辑器写入时重复插入 |
| 快捷收集 · 完整 | 浏览器可收集链接、选区、截图和页面内容。深链支持 append、checkbox、task，经收件箱写入今天，文本折成单行并去重 | 可接 macOS 快捷指令。深链没有任意改写指定项目笔记的权限。重复提交完全相同的文本要验证是否符合习惯 |
| 导入 · 有限 | 设置中的导入入口支持 Reflect Classic ZIP，包含笔记和附件 | 未见完整 Logseq 导入器。旧图谱副本先转换 journals 日期、pages 路径和 TODO。块引用、查询、属性与附件另做差异清单，避免把“能打开”当作迁移成功 |

源码与测试 · [daily-stream.test.tsx](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/web/src/components/daily-stream.test.tsx) [daily-note-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/daily/daily-note-service.ts) [editor-section.tsx](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/web/src/components/settings/editor-section.tsx) [template-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/documents/template-service.ts) [note-templates.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/docs/porting/note-templates.md) [deep-links.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/docs/deep-links.md) [capture-drain-service.test.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/capture/capture-drain-service.test.ts) [import-section.tsx](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/web/src/components/settings/import-section.tsx)

### 2.2 双链、组织和搜索

**页面双链值得直接保留。** 输入 `[[项目名]]` 后有候选、悬停预览与跳转。目标笔记显示按来源分组的反链片段，可折叠和分页。来源按日记日期或更新时间排列。标题可配 YAML 别名，也兼容 Classic 的 `//` 写法。

改名涉及三步。先改写指向旧标题的链接和跟随标题的显示文字，再把旧名补成别名，最后将文件移动到新名称对应的路径。这些步骤可分别失败。**看板应引用笔记 ID，不能把标题、路径或数组下标当作永久卡片 ID。** 旧笔记可能尚无 ID，添加项目属性时再按原机制分配。按路径追踪的临时选择在移动后要重新解析。

| 使用场景 | 现有能力 | 仍有边界 |
|---|---|---|
| 从项目回顾多日记录 | 双链、别名、片段及反链分页 | 没有找到 Logseq 式 UUID 块引用、块嵌入或自动归集所有未链接提及。日常输入可用显式页面链接 |
| 快速找到相关资料 | ⌘K、本地全文检索、标签、最近访问、置顶、笔记内查找。检索代码对中日韩等不分词文字有专门匹配逻辑 | 标签必须以字母类字符开头，支持汉字和斜杠。纯数字标签不计。中文匹配逻辑不能证明拼音、同义词及大图谱性能 |
| 在 All Notes 管项目 | 已有表格、键盘导航、标签筛选、固定常用标签和批量移入废纸篓。移动端 All 另有时间与链接等组合筛选 | “Custom”是自由输入标签，表格按预设列展示。未见任意属性列、保存复合筛选、按字段拖动的看板 |
| 本地语义搜索 | 可选启用本地向量模型、下载与索引进度、相关笔记。隐私文档列出首次下载约 330 MB | 文档标注 Intel Mac 和 iOS 无该运行时。普通全文搜索无需模型。建议先验证普通搜索再决定是否开启 |

源码与测试 · [backlinks-panel.tsx](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/web/src/components/backlinks-panel.tsx) [backlinks.rs](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/crates/index/src/read/backlinks.rs) [title-rename-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/documents/title-rename-service.ts) [note-aliases.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/docs/porting/note-aliases.md) [extract.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/markdown/extract.ts) [fts.rs](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/crates/index/src/text/fts.rs) [custom-filter-menu.tsx](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/web/src/components/all-notes/custom-filter-menu.tsx) [all-notes-filters.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/app/src/search/all-notes-filters.ts) [all-notes-screen.test.tsx](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/web/src/components/all-notes/all-notes-screen.test.tsx) [semantic-search-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/embeddings/semantic-search-service.ts)

### 2.3 Tasks 已经足够轻量

```markdown
- [[供应商对账]] 今天确定了账单格式
- [ ] 会议中临时核对三列
+ [ ] 找供应商确认汇率 [[2026-12-18]]
```

方框仅留在笔记，圆形任务进入全局 Tasks。在 Tasks 中可编辑、完成、安排日期、批量处理、按来源查看并回到原文。默认按 Current、Overdue、Upcoming 及普通笔记分组，支持单独筛选置顶等来源。昨天未指定截止日的日记任务今天仍在 Current，只有显式到期且日期已过才进 Overdue。

**容易误用的规则**是任务内第一个合法的日期双链就算截止日。“参考 [[2026-12-01]] 的会议，周五回复”可能被当成过期任务。把历史日期放在父级说明或其他行。若实际频繁误判，优先在编辑器提示已解析的到期日，避免自行引入第二套日期语法。

**二开边界**是 taskId 只在当前运行期间稳定。写入地址由笔记路径、内容修订、语法树路径、任务文本和完成状态组成。遇到外部编辑会寻找内容相同的最近任务，找不到才报告过期。重复文本、跨日移动和重启后仍要维持顺序的卡片超出了这个模型。不要把任务表行号长期写进看板。

源码与测试 · [tasks-data-flow.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/docs/tasks-data-flow.md) [group-tasks.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/tasks/group-tasks.ts) [task-schedule-content.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/tasks/task-schedule-content.ts) [task-reconcile.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/tasks/task-reconcile.ts) [task-service.test.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/tasks/task-service.test.ts) [extract.test.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/markdown/extract.test.ts)

## 3. 其他已实现能力与不能忽略的限制

| 模块 | 已有实现 | 评估与边界 |
|---|---|---|
| 外观和快捷键 | 跟随系统、明暗模式，编辑器排版选项，快捷键展示和搜索 | 缺少用户 CSS 加载入口。搜索快捷键不等于自由重绑定。先用设置消除大纲感，剩下再补 CSS |
| AI 问答 | ⌘J 对话、检索与读取笔记、上下文管理、会话历史和引用。配置包括 OpenAI、Anthropic、Google、OpenRouter、OpenAI 兼容端点和 ChatGPT | 配置项不保证所有供应商支持全部工具。优先复用现有隐私检查，避免新增字段被拼进云端请求 |
| 选区处理和语音 | 自定义提示词能替换或追加，录音可转写、命名、格式化，失败可重试 | 语音涉及外部服务。关闭自动排版仍可能发送转写文本生成标题。日记设为私密也不能阻止主动录制的新音频送往服务商 |
| 日历和联系人 | 系统授权、选日历、当天事件、会议笔记、参与人关联、同名联系人建议 | 依赖系统权限和平台框架。macOS 有实际入口，不能据此推断其他端能力完全一致 |
| 分享和附件 | 可附文件、预览媒体、复制笔记深链。连接 GitHub 后可发布、更新和撤销 Gist 链接，私密笔记有发布限制 | Gist 链接会让内容离开设备。修改本地笔记后需留意分享版本。不要把未列出的链接当成访问控制 |
| 脚本与扩展 | CLI 支持 today、search、show、tasks、path、open 以及 JSON 输出。另有为当前图谱安装 Agent Skill 的逻辑 | CLI 侧重读取与打开。浏览器剪藏和 Agent Skill 都不能给编辑器加载任意 UI 插件。上游明确暂不做通用插件 API |
| 多端 | Tauri 桌面壳，iOS Swift 壳和共享移动页面，包含日记、笔记、任务、聊天、设置。仓库也有 Android 工程和 IPC 适配 | Android 代码存在，README 与发布文档未将其列为常规交付目标。首版只做桌面 UI，其他端至少能读写原文且不丢字段 |

源码与说明 · [appearance-section.tsx](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/web/src/components/settings/appearance-section.tsx) [schema.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/settings/schema.ts) [note-tools-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/ai/chat/note-tools-service.ts) [selection-transform-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/ai/selection-transform-service.ts) [meeting-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/contacts/meeting-service.ts) [note-gist-action.tsx](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/web/src/components/context-sidebar/note-gist-action.tsx) [main.rs](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/cli/src/main.rs) [agent-skill-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/ai/agent-skill-service.ts) [privacy.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/docs/privacy.md) [distribution.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/docs/distribution.md) [README.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/README.md)

## 4. 同步、隐私和数据恢复

### 哪些数据能恢复

| 数据 | 位置及意义 | 自用版需要守住的条件 |
|---|---|---|
| 正文、别名、任务、项目属性 | daily/、notes/ 文件及头部 YAML。templates/ 单独存放模板 | Markdown 是长期事实来源。即便没有自用版，普通编辑器仍应读得懂 |
| 附件和录音 | assets/、audio-memos/ 等文件 | 备份不能只复制 .md。换图谱后验证相对路径和附件可访问性 |
| 索引 | .reflect/index.sqlite。全文、反链、任务、向量等可以从源数据恢复 | **不能直接删除整个库**。chat_* 和 note_visits 有不可从 Markdown 重建的记录。默认图谱 Git 忽略 .reflect/，仅靠 Git 也无法还原这些历史 |
| 账号与密钥 | 系统钥匙串，偏好另存。正式与 Beta 版存在共享项 | 新 Bundle ID 不足以证明完全隔离。自用版要核对设置目录、钥匙串服务名、URL scheme、应用组、浏览器原生宿主和最近图谱 |

### 冲突处理到了什么程度

Git 已有 GitHub 连接、通用 SSH 远端、提交与合并时的图谱锁、重试及工作树保护。iCloud 支持迁移图谱和保留原件。两者都可能处理同一批 Markdown，官方推荐每个图谱选一种主同步方式。iCloud 路径对其他文件可能保留冲突副本。

源码中的冲突处理分层尝试三方合并、头部逐键合并、追加合并和词级合并。**逐键合并仅适用于正文一致、头部是扁平单行键值的情况。** 若两端把同一个 status 分别从 planned 改成 doing 和 done，逐键合并会放弃，后续文本合并不理解状态机。嵌套 YAML 也会退出这一层。需要在读入时验证枚举，对异常值保留原文并提示，别默默归入“待办”。两端同时追加日记比两端同时重排整张看板更容易合并，这也是首版不保存列内手动顺序的原因。

### 私密标记的边界

`private: true` 用于限制被工具读取和对外发送，CLI、AI 笔记工具和 Gist 都有相应约束。**它不加密磁盘文件，也不排除你配置的 Git 备份。** 手工粘贴到聊天框的文本、系统提示词和新录音另算。官方发布构建还可能有脱敏的诊断上报。自用版应核对构建时的遥测、密钥和更新配置。个人笔记不要放在本次公开源码仓库中。

源码与设计约束 · [lib.rs](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/crates/index-schema/src/lib.rs) [graph_gitignore.rs](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/crates/graph-io/src/graph_gitignore.rs) [git-backup-safety.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/docs/git-backup-safety.md) [icloud-sync.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/docs/icloud-sync.md) [ladder.rs](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/crates/graph-io/src/conflict/ladder.rs) [frontmatter.rs](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/crates/graph-io/src/conflict/frontmatter.rs) [privacy-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/privacy/privacy-service.ts)

## 5. 远期技术备忘 · 项目属性与看板（暂缓）

### 5.1 先用原生功能验证是否要开发

连续几天在日记写 `[[供应商对账]]`，专门的项目笔记正文放 `#项目`，将该标签固定到 All Notes。先试以下现成搜索条件。搜索框的能力比 All Notes 的 Custom 标签按钮更广。

| 想回答的问题 | 查询 |
|---|---|
| 哪些日记提到该项目 | `is:daily links:"供应商对账"` |
| 项目页又链接了哪些笔记 | `linked-from:"供应商对账"` |
| 指定日期起修改过的项目笔记 | `#项目 updated:>2026-12-01`，当前语法包含起始日，依据修改时间 |
| 同时拥有两个标签 | `#项目 #工作`，多个标签取交集 |

如果只需找回项目上下文，已经可以停在这里。要频繁回答“本周有哪些项目卡在进行中”，再做状态字段和看板。搜索表达式由 [filter-query.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/indexing/filter-query.ts) 解析，示例见 [filter-query.test.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/indexing/filter-query.test.ts) 。

### 5.2 未来若启动结构化功能，可按以下依赖顺序做

| 顺序 | 改动 | 实现范围与退出条件 |
|---|---|---|
| 0 | 自用构建隔离 | 开发先用已有 Reflect Dev。独立发行前处理签名、应用标识、设置、更新源和深链。确认不会装入官方包、误开正式图谱 |
| 1 | 外观微调 | 从编辑器区域的字号、行距、宽度开始。确实需要 CSS 时优先做设备级、本机用户主动编辑的样式，提供关闭与恢复默认。避免自动执行同步图谱内不受信任的样式，限制外部资源和全局覆盖 |
| 2 | 只读项目列表 | 复用 All Notes 选中标签后的候选集，单独组件展示项目、状态、截止日。以同一个查询结果驱动表格和看板，先核验多页结果和数量，再开放写入 |
| 3 | 单字段编辑 | 先做状态下拉菜单与键盘移动，再加拖拽。三者调用同一条修改路径。失败恢复卡片并显示可操作的原因 |
| 4 | 视图和字段扩展 | 有重复的筛选需求再保存视图。优先枚举、日期、数值，后续按需求加字段配置。跨表关系、公式、块 ID、通用插件平台暂缓 |

**两种看板的成本不同。** 项目板一篇笔记一张卡，现有身份和文件级提交可用，难度中等。任务板如果仅切换完成状态，可复用 Tasks。若要求任意多列、同名任务跨天移动、永久排序及双向关联，就需要新的任务身份和合并规则，难度高。建议选项目板，日记待办仍在 Tasks 中处理。

### 5.3 具体数据与写入路径

下面是建议的新字段，当前版本不会自动显示它们。保留已有 ID，不要求用户自己填写。项目成员资格由正文标签决定，不额外维护第二个 type 字段。

```markdown
---
project_status: doing
project_due: "2026-12-18"
---

# 供应商对账

#项目

详见 [[对账规则]]。
```

1. **读**。从索引按标签找普通笔记，显式排除日记和模板（桌面标签筛选可包含日记）。首次只读取候选笔记的源内容，按修订缓存，复用已有会话缓冲区。不要仅拿当前可见页做全局分组。候选量大时先测首屏、内存和首次完整分组时间，再决定是否添加持久化投影。
2. **解析**。用已有 YAML 解析器，入口处校验枚举与日历合法性。缺失、未知值、解析失败分别呈现。字段名冲突不强改。现有解析可保留未知键，但常规 FrontmatterPatch 只列举 ID、别名、置顶、隐私、Gist、联系人等字段，随意扩展对象不会自动获得写入和查询能力。
3. **写**。通过 NoteDocumentService.commitSourceEdit 在最新正文上运行同步转换，带入读取时的图谱 generation，保持 createIfMissing 关闭。校验目标 ID 和原状态仍相符，再使用 upsertFrontmatter 只改目标键。转换可能重跑，不能夹带 UI 副作用。没有 ID 的旧笔记先完成归属校验和 ID 分配。不要用未加保护的 commitFrontmatter 处理消失的卡片，该入口可创建缺失文件。
4. **刷新**。活跃会话保留尚未落盘的键入，其他笔记走修订比对与重试。落盘失败回滚 UI。已落盘但 indexSeq 为空时区分无变化、索引暂停或失败，重新读取并等待索引恢复，避免二次写入。重命名、移入废纸篓、切换图谱后旧卡片需失效。
5. **兼容**。在上游原版中改标题、切私密、插入正文，再用 Fork 检查自定义字段。测试未知键、注释、嵌套值、损坏 YAML 及冲突副本。上游已有未知键及正文保留测试，但没有对本方案的端到端承诺。

相关接口 · [note-document-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/documents/note-document-service.ts) [note-session-frontmatter.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/documents/note-session-frontmatter.ts) [frontmatter.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/markdown/frontmatter.ts) [frontmatter.test.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/markdown/frontmatter.test.ts) [index-writer.test.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/indexing/index-writer.test.ts)

### 5.4 模块放置

| 层 | 当前职责 | 建议的最小改动 |
|---|---|---|
| packages/core | 图谱会话、文件、解析、索引和隐私等共享规则 | 将项目字段解析、候选读取和状态更新集中在新增 collections/ 下。入口接受依赖，沿用已有服务创建方式。表格和看板不各自解析 YAML |
| packages/app | 命令、菜单、窗口和导航 | 首版直接在 All Notes 切视图。需要全局快捷键时再增加命令，暂不新增独立路由 |
| apps/web | React 页面、键盘交互及各平台适配 | 新建独立 collections 组件目录和局部样式。只在 All Notes 接一个视图切换点。不要复制整张上游表格或改写编辑器 |
| crates/index 与 crates/index-schema | 查询和版本化持久投影 | 首版不占上游迁移号。当前 schema 25，最低兼容标记 23。若 Fork 抢用 26 而上游也发布不同的 26，已升级设备可能跳过上游建表。只改 Git 文件名无法修复已写入磁盘的版本号 |
| crates/types 与平台壳 | 原生命令声明、生成绑定、Tauri、Swift、Kotlin | 先复用已有读写。如必须新增命令，改声明和处理器后运行 pnpm gen:types。不要直接维护生成文件。平台不支持的入口要显式隐藏 |

若实测项目量迫使增加 SQL，先尝试贡献可复用的属性读取能力给上游。保留在 Fork 时，应设计独立可重建的扩展投影及版本记录，并用“旧 Fork 库升级到新 Fork”和“官方库首次打开”分别测试。主库的持久历史不能靠删除重建处理。没有量化瓶颈前不引入第二个数据库。

架构入口 · [AGENTS.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/AGENTS.md) [create-core-services.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/create-core-services.ts) [app-commands.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/app/src/commands/app-commands.ts) [all-notes-screen.tsx](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/web/src/components/all-notes/all-notes-screen.tsx) [commands.rs](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/crates/types/src/commands.rs) [database-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/indexing/database-service.ts)

## 6. 怎么让以后合并上游更省力

### 6.1 当前最容易撞车的文件

以本次基线为终点，取最近 200 个非合并提交，最早日期为 2026-11-20。按每个文件出现的提交数统计。数字表示改动频率，不能直接换算成冲突概率。

| 文件 | 次数 | 应对 |
|---|---:|---|
| pnpm-lock.yaml | 22 | 能用已有依赖先复用。确需新增库时独立提交，冲突先理清依赖声明再由匹配的 pnpm 生成锁文件 |
| packages/types/src/wire-gen.ts | 20 | 只从命令定义生成，合并时不要逐行手修 |
| packages/app/src/whats-new/whats-new-content.ts | 16 | 按项目约定为用户可感知的新功能写简短条目，产品说明另存，避免在上游更新记录中维护长文 |
| crates/types/src/commands.rs | 15 | 能用现有读写就不加原生命令 |
| packages/core/src/index.ts 与 create-core-services.ts | 各 13 | 导出和装配各保留少量入口，功能规则放新增文件 |
| apps/web/src/styles/index.css 与 components/session-editor-view.tsx（同属 apps/web/src） | 各 8 | 样式局部加载，避免格式化整个样式表。看板功能不侵入编辑器生命周期 |
| crates/index-schema/src/lib.rs | 6 | 重点审迁移顺序与磁盘兼容，防止 Git 自动合并后出现运行时冲突 |
| apps/web/src/components/all-notes/all-notes-screen.tsx | 3 | 适合只接入一个切换入口。保持原列表和已有键盘导航 |

复核方法：在本地仓库执行下面的只读命令。

```sh
git log -200 --no-merges --format= --name-only 6c5f0dfc |
  sed '/^$/d' | sort | uniq -c | sort -nr | head -40
```

### 6.2 开发版与个人长期安装版

标准桌面设置指向 team-reflect 的 latest.json，自动安装偏好默认开启，macOS 适配器允许静默安装。若未修改更新配置就长期使用自编译正式版，满足版本与签名等条件时可能被官方更新覆盖。只改显示名称不能消除该风险。

**先用现成开发配置。** tauri.dev.conf.json 已设 Reflect Dev、app.reflect.desktop.dev 和 updater-dev-noop 地址。开发脚本会加载该覆盖文件。日常安装前另建个人构建覆盖，明确关闭官方检查或切到自己控制的签名源。检查最终打包配置及实际网络请求，确认设置、钥匙串和应用协议是否隔离。不要把本地签名材料或令牌提交到公开 Fork。

以仓库 .node-version 的 Node 24 和 package.json 固定的 pnpm 12.26.0 为准，README 的 pnpm 10 说明落后于该快照。另需 Rust 与 macOS 的 Xcode Command Line Tools。以下是后续首次开发命令，原始调研阶段未安装依赖，个人版构建情况见文首。

```sh
cd ~/codex_default/reflect-open
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm tauri:dev
```

配置证据 · [.node-version](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/.node-version) [package.json](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/package.json) [package.json](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/tauri/package.json) [tauri.conf.json](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/tauri/tauri.conf.json) [tauri.dev.conf.json](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/tauri/tauri.dev.conf.json) [tauri-updater.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/apps/web/src/services/tauri-updater.ts) [update-service.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/app/src/app/update-service.ts) [schema.test.ts](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/packages/core/src/settings/schema.test.ts)

### 6.3 分支模型与更新步骤

保留 `master` 作为上游镜像，日常二开使用 [`dev`](https://github.com/ZackYJz/reflect-open/tree/dev)。按独立能力拆分提交，避免改名、锁文件更新和业务逻辑混在同一提交。长期分支采用 merge，保留每次同步节点。上游也可以通过稳定标签 vX.Y.Z 引入，先确认所选标签比当前基线更新。本次基线已领先 v0.22.0。

以下是**后续同步示例**。每一步确认成功再继续，有未提交工作先保留，快进失败先查分叉原因。

```sh
git status --short --branch
git switch dev
git pull --ff-only origin dev

# 以后更新时，先在干净工作区比较双方
git fetch upstream --tags
git log --oneline master..upstream/master
git diff --stat master...upstream/master
git diff --name-only master...dev

# 仅允许镜像分支快进
git switch master
git merge --ff-only upstream/master
git switch dev
git branch --show-current
git log -1 --oneline
# 选择跟进 master 时执行。若只跟稳定版，将下行目标替换为已审核的更新标签
git merge --no-ff --no-commit upstream/master
git status
git diff --cached --stat
git diff --cached --check
```

合并停在待提交状态时，手工检查冲突并按下节验证，通过后再完成合并提交。若没有新提交就不需要创建合并提交。个人改动只推送到 `origin/dev`。其他设备若只克隆了 `master`，可用 `git remote set-branches --add origin dev` 和 `git fetch origin` 补充跟踪，再用 `git switch --track origin/dev` 首次检出。不要对含个人改动的分支做强制镜像同步。

优先跟进数据丢失、隐私、输入法和同步修复。普通 UI 和模型更新可以按稳定版批量合并。遇到编辑器本体的输入问题先核对 Meowdown 版本与上游修复，避免在应用中长期保留重复补丁。

## 7. 合并验收和当前已验证内容

### 后续改动的最低验证范围

| 场景 | 观察结果 |
|---|---|
| 日记与中文输入 | 空日记只浏览不落盘。中文候选确认不误触任务或双链。跨午夜、休眠唤醒和快速收集各落到正确日期 |
| 双链和项目改名 | 两天日记引用同一项目，改名后旧别名仍可达，反链对应正确日期，卡片不重复。同名项目不可串写 |
| 任务 | 普通清单不出现在 Tasks。昨天未定期的任务仍在 Current。指定过期日的任务进入 Overdue。更改完成状态只改目标行 |
| 看板 | 超过一页的项目不漏卡。拖动、键盘移动、下拉修改写出相同结果。关闭重启后表格与看板一致 |
| 并发 | 编辑器存在未保存中文输入时移动卡片。再模拟外部重命名、删除、切换图谱和旧状态变化。不能复活旧路径或覆盖较新正文 |
| 兼容与恢复 | 只用测试图谱副本。原版打开后再改回 Fork，验证未知键与正文。索引重建后核对聊天与访问历史、项目数量及链接 |
| 隐私和发布 | 私密项目不进入 AI、CLI 和 Gist 输出。单独确认备份目标权限。自用包启动、手动检查更新都不安装官方应用 |

按上游 [AGENTS.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/AGENTS.md) 和 [CONTRIBUTING.md](https://github.com/team-reflect/reflect-open/blob/6c5f0dfc8c5335a446f606e6dd337b500d6a77c8/CONTRIBUTING.md) 执行相关测试。涉及索引或同步需加 Rust 测试，直接运行会编译 Tauri 的 cargo 命令前先准备 sidecar。浏览器测试依赖真实浏览器环境，pnpm test 还会先构建 index-wasm。

```sh
pnpm check
pnpm test packages/core/src/markdown/frontmatter.test.ts packages/core/src/documents/note-session.test.ts packages/core/src/indexing/index-writer.test.ts
pnpm test packages/core/src/tasks/task-service.test.ts packages/core/src/documents/title-rename-service.test.ts
pnpm test apps/web/src/components/daily-stream.test.tsx apps/web/src/components/all-notes/all-notes-screen.test.tsx
```

### 先前源码调研的验证范围

- GitHub API 确认公开 Fork 的父仓库、默认分支和所属账号。Git 核对三个引用、远端、完整历史及连接性，基线可达 1,882 个提交。
- **单独编译并运行了 Rust 头部合并模块的 10 个测试，全部通过。** 包括文件内原有 7 项和临时补充 3 项。独立修改 project_status 与 project_due 得到两边更新。同一状态改成两个值、嵌套 project 对象均返回 None，表示本层不接管，后续仍可能走其他文本合并逻辑。测试临时文件已清理，未修改仓库。
- 没有构建 App、连接真实图谱、启用同步或执行完整测试套件。暂不能据此确认中文输入手感、大库速度、两端离线合并最终结果或自用包签名。提出的字段、看板、CSS 和分支流程都是建议，尚未实施。

**当前下一步**：先在 Reflect Personal 上按文首的 P0–P2 步骤完成原版体验审计，形成可复现的改动清单。
