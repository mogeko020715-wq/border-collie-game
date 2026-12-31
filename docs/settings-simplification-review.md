# 系统设置简化：排版视觉验收记录

日期：2026-12-31  
任务：`docs/tasks/settings-simplification.md`  
状态：本地实现与真实页面验收完成，待总协调复验；未提交、上传或发布

## 一、信息层级

新增 `SettingsPanel`，设置首屏不再同时展开音频表单和三个槽位：

- 返回当前故事：回到原小狗与原阅读位置。
- 看看完整版：仅 Demo 显示，复用现有统一导航处理器。
- 玩法说明：真实选择、性格／关系／纪念与自动保存说明。
- 声音：显示音乐／音效真实开关摘要，进入原 `AudioSettings`。
- 存档与备份：显示自动保存与槽位占用，进入原 `SaveManager`。
- 重新开始：独立危险操作区，继续使用原确认和出生地选择。

完整版设置没有升级入口；未增加夜间模式、全自动、关注、反馈或评论按钮。

## 二、容器与视觉

- 继续使用底部“设置”入口，没有新增顶部按钮。
- 手机为靠底工作面板，圆角上边，顶部与底部使用 `env(safe-area-inset-*)`。
- 桌面为 430px 窄面板，不拉成长表单。
- 标题与关闭不随内容滚动，只有 `settings-panel-body` 内部滚动。
- 菜单行、开关、试听、导入导出、槽位按钮均保持约 44px 或更大的操作区。
- 音乐与音效改为轨道式开关，仍保留 `role="switch"`、`aria-checked` 和可读标签。

## 三、功能保留

### 声音

- 音乐／音效独立开关、两个独立音量、试听与授权折叠均保留。
- 键盘可依次到达背景音乐、音乐音量、互动音效、音效音量、试听和“声音素材与授权”。
- 试听实际触发；音量调整为 55% 后写入 `border-collie-audio-v1`，刷新后开关与音量恢复。
- 没有修改音频资源、`gameAudio.configure` 或持久化方式。

### 存档与备份

- 导入／导出放在存档二级页首层。
- 三个手动槽位进入默认折叠的原生 `details`，摘要显示真实占用数。
- 状态通知位于折叠区外，收起槽位后仍能看见。
- 自动保存说明不再暗示跨设备同步。

真实操作通过：三个槽位保存、覆盖、读取、取消删除、确认删除、有效导出、无效导入提示、有效导入恢复。

Demo 结局槽位在完整版显示“继承并继续”：实际继承后名字保持芝麻、20 段 Demo 历史保留，完整版牌组 43 段并进入故事。

### 重开与导航

- 取消重开保留当前故事；选择乡村并确认后进入新周目命名页，真实 `home=country`。
- Demo“看看完整版”复用现有保存＋导航；普通网页无 SDK 时进入同面板失败说明，保留导出备份。
- 未修改导航接口、付费配置或评论方案。

## 四、键盘与弹窗栈

`GameDialog` 的焦点列表改为**每次 Tab 时重新读取当前可见控件**，不再只使用挂载时快照；包含原生 `summary`。焦点离开弹窗内容后也会重新回到有效控件。

实测键盘路径：

```text
关闭 → 返回当前故事 → 玩法说明 → 声音
→ 返回设置 → 背景音乐 → 音乐音量 → 互动音效 → 音效音量 → 试听 → 授权

存档 → 导出备份 → 导入备份 → 手动存档位
→ Enter 展开 → Tab 到第一个“保存当前” → Enter 保存
```

因此折叠后新出现的按钮不仅可点击，也确实进入 Tab 顺序。

Escape 关闭、焦点返回底部设置按钮、背景点击关闭、二级页返回均通过。原 portal 与弹窗栈保留。

## 五、尺寸与实图

验证尺寸：

- `390×844`：完整版／Demo 主面板、声音、存档折叠与展开、重开、导航回退。
- `375×667`：小屏主面板、槽位展开与内部滚动；滚动前后标题和关闭坐标不变，无横向溢出。
- `1280×900`：桌面主面板与槽位展开。

截图位于 `docs/screenshots/settings-simplification/`：

1. `01-main-mobile-full.png`
2. `02-audio-mobile.png`
3. `03-saves-collapsed-mobile.png`
4. `04-slots-expanded-mobile.png`
5. `05-reset-confirm-mobile.png`
6. `06-main-mobile-demo.png`
7. `07-full-version-fallback-demo.png`
8. `08-main-desktop.png`
9. `09-slots-desktop.png`
10. `10-main-small.png`
11. `11-saves-small-scrolled.png`

## 六、构建与边界

最终 `npm run compat:css`、`npm run check`、`npm run lint`、正式版与 Demo 构建全部通过，仅有既存包体积提示。

修改文件：

- 新增 `src/components/game/SettingsPanel.tsx`
- `SaveManager.tsx`、`AudioSettings.tsx`、`GameDialog.tsx`
- `DogGame.tsx` 设置段、`DogGame.css` 与生成后的兼容 CSS

没有新增设置字段、存档键、剧情、数值、音频内容或存储机制。Demo 仍为 20 段，完整版与 Demo 存储隔离不变。

普通网页与浏览器模拟安全区已验收；**小工具真实安全区、系统返回与设备实际听感仍需真机确认**，不以浏览器结果冒充。导航真机未通过与 Demo 结局 B 方案仍分别保留，本任务没有宣称它们已修复或接入。

## 七、口袋犬舍像素版：2026-12-31 追加验收

用户要求按已选定的 B「口袋犬舍」重做设置视觉。本轮保留前述信息架构与全部功能，只替换设置模块的视觉语言；当前为本地可验收版本，未发布。

### 视觉实施

- 使用 `src/game/pixel-ui.ts` 的原生 16×16 网格补充声音、音乐、帮助、存档、重开、导入、导出、删除与返回图标，由 `PixelUiIcon` 统一渲染。代码绘制，无图片模型。
- 面板使用暖纸色 `#fcfbf1`、低饱和苔绿、3px 硬边和错位实体阴影；桌面仍宽 430px，手机仍为底部安全面板。
- 菜单、备份与存档按钮使用方形描边与按压位移；开关、滑杆、滑块改为方形像素构件。
- 中文标题继续使用 Songti，正文使用 PingFang／项目原字体，不以像素字体牺牲中文阅读。
- `GameDialog` 新增可选 `closeIcon`，仅设置弹窗传入像素关闭图标，其他弹窗保持原样。
- 不增加未经本批验收的夜间开关、全自动、关注或反馈入口。

### 真实页面复验

验证对象为 `npm run build` 后由 `http://127.0.0.1:4175/` 提供的正式版与 Demo 构建，使用无玩家数据的隔离 Chrome／CDP，不读取或覆盖用户真实存档。

- `390×844`、`375×667`、`1280×900` 无横向溢出；小屏内容滚动时标题与关闭按钮坐标不变。
- 音乐与音效开关真实切换；音乐音量通过键盘调至 55%，刷新后仍为 55%。
- 三槽位默认折叠；原生 Enter 完整按键序列展开，Tab 到达“保存当前”，Enter 保存，占用数和状态提示正确更新。
- Escape 关闭并返回底部设置入口；桌面保持 430px 窄面板。
- Demo 保留“看看完整版”，真实页面无脚本异常；本批未修改剧情、存档字段、音频资源或导航机制。
- 自动化初次 Enter 未展开是测试脚本漏发字符事件，补全浏览器标准 `keyDown(text) → keypress → keyUp` 后通过；不是以此为由修改生产行为。

验证数据：`docs/screenshots/settings-simplification/pixel-settings-verification.json`。

像素实图均位于 `docs/screenshots/settings-simplification/`，并已回读：

1. `pixel-main-mobile.png`
2. `pixel-audio-mobile.png`
3. `pixel-saves-mobile.png`
4. `pixel-saves-expanded-mobile.png`
5. `pixel-saves-small.png`
6. `pixel-main-desktop.png`
7. `pixel-main-demo-mobile.png`

原 `01-` 至 `11-` 截图保留作非像素版前后对照，没有删除或覆盖。

### 构建与边界

最终 `npm run compat:css`、`npm run check`、`npm run lint`、`npm run build` 通过；只有既有包体积提示。测试浏览器与临时验证脚本已清理，独立预览服务继续保留。

本批增加或修改：`pixel-ui.ts`、`PixelUiIcon.tsx`、`SettingsPanel.tsx`、`AudioSettings.tsx`、`SaveManager.tsx`、`GameDialog.tsx`、`DogGame.tsx` 设置段、`DogGame.css` 与生成后的兼容 CSS。

**真实小工具安全区、系统返回与设备扬声器听感仍需设备验收。夜间模式仍只属于此前独立视觉样板，本批没有新增外观设置或持久化。**


## 八、总协调复验通过：口袋犬舍像素设置弹窗（2026-12-31）

结论：设置简化与像素视觉已在真实页面形成完整可用闭环，**本地复验通过**。没有提交、上传或发布。

### 实际核验

- 对象：`http://127.0.0.1:4175/` 的正式版与 Demo 生产构建；使用独立 Chrome 资料目录，不读取或覆盖玩家数据。
- 首屏保留返回当前故事、玩法说明、声音、存档与备份及末尾重开；Demo 另外显示“看看完整版”，完整版不显示升级入口。
- 音乐开关真实切换；音乐音量用键盘调至 55%，刷新后仍为 55%，开关状态也正确恢复。
- 原生 `details` 默认折叠；键盘 Enter 展开，Tab 到达槽位操作，保存后占用数和状态提示正确更新。
- Escape 关闭后焦点返回底部设置入口。`GameDialog` 在当前 Tab 时重新读取可见控件，折叠展开后的按钮确实可达。
- Demo 无 SDK 时显示完整版失败说明，并保留“先导出体验存档”，不伪造导航或购买结果。
- 390×844 手机和 1280×900 桌面均无横向溢出，桌面面板约 430px；浏览器脚本异常为 0。

### 实图

总协调本次新增并回读：

- `docs/screenshots/settings-simplification/coordinator-main-mobile.png`
- `docs/screenshots/settings-simplification/coordinator-saves-expanded-mobile.png`
- `docs/screenshots/settings-simplification/coordinator-main-desktop.png`

视觉原有七张像素实图与非像素对照均保留，没有覆盖。

### 标准检查与并行边界

- 最终 `npm run check`、`npm run lint`、`npm run build` 全部通过。
- 复验初期共享 `DogGame.tsx` 曾被并行界面接入的重复声明／缺失引用阻塞；后续工作区已恢复，最终全量复跑通过。总协调没有代改、回退或格式化其他负责人的代码。
- 临时验证脚本和独立浏览器资料已清理。

### 尚未验证

真实小工具安全区、系统返回、设备扬声器听感，以及完整版导航的平台网络错误仍需各自后续验证。设置页复验通过不代表导航已经恢复，也不代表评论分享或夜间设置已接入。
