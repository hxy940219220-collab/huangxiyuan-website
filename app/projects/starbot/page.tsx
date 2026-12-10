import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LightboxProvider, LightboxTrigger } from "../LightboxGallery";
import { ProjectPager } from "../ProjectPager";
import common from "../showcase.module.css";
import styles from "./starbot.module.css";

const repo = "https://github.com/hxy940219220-collab/StarBot";
const assets = "/projects/starbot";
const title = "StarBot 星友 · 多 Agent 编排工作台";
const description = "在一个项目群里为多个机器人分工。StarBot 将任务路由、子任务交接、结果回传和人工改派放进同一工作台，每位助手可独立选择模型、工具和工作目录。";

type ProductView = {
  file: string;
  title: string;
  caption: string;
  alt: string;
  previewAlt?: string;
  width: number;
  height: number;
};

const workspace: ProductView = {
  file: "hero-workspace", title: "StarBot 桌面工作台",
  caption: "左侧是助手与协作群。当前选中的 WorkBuddy 在检查本机环境，中间显示执行步骤，右侧可以查看它的角色、模型和记忆。",
  alt: "StarBot 桌面工作台，左侧列出 Grok、GPT、WorkBuddy 和创意协作群，中间是环境检查任务记录，右侧为助手档案。",
  width: 2200, height: 1362,
};

const group: ProductView = {
  file: "group-chat", previewAlt: "新建群聊窗口，成员列表中三位助手被勾选", title: "把不同模型的助手编入同一项目群",
  caption: "勾选入群的助手，再设定群目标、成员分工，以及共同使用的浏览器和群记忆。",
  alt: "新建群聊和群聊设置两个实际窗口，分别展示成员选择、群定位、分工、协同浏览器与记忆隔离开关。",
  width: 2880, height: 1056,
};

const handoff: ProductView = {
  file: "channel-handoff", previewAlt: "季度发布群里销售助手汇报数据，研究助手跟进核对，群成员追问区域明细", title: "季度发布项目群里的任务交接",
  caption: "在内置演示中，Chief 拆出三项工作。销售助手回报数字，研究助手跟进核对来源。",
  alt: "产品自带季度发布场景的群聊截图，Chief 分解任务，Sales Outbound 回复，Research 跟进来源，Avery 追问。",
  width: 1620, height: 1170,
};

const studio: ProductView = { file: "create-agent-studio", previewAlt: "星友工坊中白羊座助手的形象、涂装和岗位设置", title: "定义每位助手的岗位", caption: "在星友工坊选择角色形象、填写职责并绑定模型。项目组可以分别设置负责检索、撰写或复核的助手。", alt: "星友创建工坊中的星座形象、颜色、角色设定和模型选择界面。", width: 2560, height: 1612 };

const operations: ProductView[] = [
  { file: "models-center", previewAlt: "模型中心列出第三方模型服务预设和添加 API 接口的入口", title: "按岗位选择模型来源", caption: "模型中心集中配置本机 CLI、第三方 API 和本地模型。组队时可以让不同成员使用不同的模型服务。", alt: "模型中心的本机 Agent 接入界面与第三方模型服务预设列表。", width: 2880, height: 1056 },
  { file: "memory-vault", previewAlt: "长期记忆设置中的记忆容量、自动整理和工作流学习选项", title: "区分个人经验与项目记忆", caption: "助手可以保存偏好与工作经验，用户可以查看、固定和编辑条目。群设置另有共享记忆和仅在本群使用记忆的选项。", alt: "记忆策略设置和对话中的记忆保存提示。", width: 2880, height: 1056 },
  { file: "marketplace", previewAlt: "应用连接列表中的自定义 MCP 服务和可授权工具", title: "为助手配置工作工具", caption: "在市集查看工具的连接状态，也可添加自定义 MCP 服务。实际可调用的能力取决于已连接的服务及其授权。", alt: "星友市集的应用连接列表，展示已启用工具和其他可连接的服务。", width: 2200, height: 1362 },
  { file: "schedule-and-usage", previewAlt: "模型用量面板展示 Token、费用估算、对话轮次和耗用分布", title: "安排例行工作，核对模型开销", caption: "在月历里管理定时叮嘱，在用量页按时间段和助手查看 Token 消耗、对话轮次和预估费用。", alt: "定时叮嘱月历和模型用量看板的并排实拍。", width: 2474, height: 796 },
];

const companion: ProductView[] = [
  studio,
  { file: "zodiac-gallery", previewAlt: "两排展出的十二款星座角色", title: "十二星座角色图鉴", caption: "十二款角色是助手的视觉身份，方便在会话、群组和悬浮窗口里认出成员。", alt: "StarBot 产品角色图鉴中的十二款软陶星座形象。", width: 2480, height: 1200 },
  { file: "floating-companion", previewAlt: "悬浮星友旁显示快捷操作、缩放和隐藏选项", title: "桌面悬浮助手", caption: "从悬浮星友打开快捷操作，切换模型、打开语音或调整显示大小。", alt: "桌面悬浮星友及其模型选择、缩放菜单。", width: 1903, height: 836 },
  { file: "dynamic-island", previewAlt: "灵动岛设置中的内置屏和外接显示器预览", title: "任务状态与灵动岛", caption: "从屏幕顶部查看录音、思考和任务完成状态，可分别配置内置屏和外接屏的显示方式。", alt: "任务状态示意与 Mac 顶部灵动岛配置界面。", width: 2880, height: 1128 },
  { file: "profile-and-mobile", previewAlt: "个人资料中的使用统计和活跃日历", title: "手机连接与活动记录", caption: "桌面端管理已配对的手机，个人面板汇总日常使用记录。", alt: "桌面个人资料、年度热力图与手机连接管理页。", width: 2880, height: 1056 },
  { file: "appearance-and-audio", previewAlt: "启动画面中的紫色星环与星座角色", title: "启动动画与语音设置", caption: "启动时，十二个星座围成星环。设置页可预览外观主题，调整音效、听写和任务朗读。", alt: "StarBot 外观与声音设置、语音选项及开屏效果组合图。", width: 2880, height: 2032 },
];

const collaboration = [group, handoff];
const views = [workspace, ...collaboration, ...operations, ...companion];
const gallery = views.map((view) => ({
  src: assets + "/" + view.file + ".webp", alt: view.alt, title: view.title, caption: view.caption,
}));

const stages = [
  ["确定谁接单", "在群消息开头 @ 指定成员，即可直接交办。普通请求由编排器结合成员职责和对话上下文选择接手者。"],
  ["拆分与并行", "负责人可以委派子任务或转交所有权。独立任务可以并行，声明使用同一浏览器或重叠工作目录的任务依序执行。"],
  ["收回结果", "子任务完成后把状态与产出传回负责人。负责人等齐所需结果，再结合各成员的工作回复原请求。"],
  ["保留人工控制", "运行中可以暂停任务，随后恢复、改派或取消。已有群消息保留，团队可以回看任务的交接过程。"],
];

export const metadata: Metadata = {
  title: title + " | HXY Projects", description,
  alternates: { canonical: "/projects/starbot" },
  openGraph: { title, description, url: "/projects/starbot", type: "website", images: [{ url: gallery[0].src, alt: workspace.alt, width: workspace.width, height: workspace.height }] },
  twitter: { card: "summary_large_image", title, description, images: [gallery[0].src] },
};

function ProductImage({ view, overview = false }: { view: ProductView; overview?: boolean }) {
  const image = overview ? assets + "/" + view.file : assets + "/previews/" + view.file;
  return (
    <LightboxTrigger index={views.indexOf(view)} label={"放大查看" + view.title}
      className={overview ? styles.overviewImage : styles.preview}>
      <Image src={image + ".webp"} alt={view.previewAlt ?? view.alt}
        width={overview ? view.width : 960} height={overview ? view.height : 600}
        preload={overview} unoptimized={!overview} loading={overview ? undefined : "eager"}
        sizes={overview ? "(min-width: 1100px) 1040px, 96vw" : "(min-width: 1100px) 506px, (min-width: 700px) 48vw, 94vw"} />
    </LightboxTrigger>
  );
}

function FeatureGrid({ items }: { items: ProductView[] }) {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <figure key={item.file} className={styles.card}>
          <ProductImage view={item} />
          <figcaption>
            <h3>{item.title}</h3>
            <p>{item.caption}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function StarBotPage() {
  return (
    <LightboxProvider items={gallery}>
      <main className={common.page + " " + styles.page}>
        <header className={common.header}>
          <div className={common.wrap}>
            <Link href="/" className={common.wordmark}>HXY / EVAN</Link>
            <Link href="/#project-starbot" className={common.back}>← 返回项目栏</Link>
          </div>
        </header>
        <div className={styles.content}>
          <section className={styles.hero}>
            <p className={common.kicker}>Multi-Agent · 桌面工作台</p>
            <h1>StarBot <span>星友</span></h1>
            <p className={styles.intro}>让多个 AI 助手分头执行，再把结果交回同一个项目群。</p>
            <div className={styles.links}>
              <a href="#architecture" className={common.demoLink}>查看编排架构 ↓</a>
              <a href={repo} className={common.back}>GitHub 源码 ↗</a>
            </div>
          </section>
          <figure className={styles.cover}>
            <ProductImage view={workspace} overview />
            <figcaption>{workspace.caption}</figcaption>
          </figure>
          <section id="architecture" className={styles.section} aria-labelledby="architecture-title">
            <h2 id="architecture-title">一次群任务如何流转</h2>
            <div className={styles.flow}>
              {stages.map(([name, detail]) => <article key={name}>
                <h3>{name}</h3><p>{detail}</p>
              </article>)}
            </div>
            <FeatureGrid items={collaboration} />
            <div className={styles.notes}>
              <a href={repo + "/blob/main/docs/architecture/channels-and-messaging.md"}>编排架构文档 ↗</a>
              <a href={repo + "/blob/main/src/renderer/stories/channel-story-support.tsx"}>季度发布演示数据 ↗</a>
            </div>
          </section>
          <section id="operations" className={styles.section} aria-labelledby="operations-title">
            <h2 id="operations-title">模型、工具与运行管理</h2>
            <FeatureGrid items={operations} />
          </section>
          <section id="companion" className={styles.section} aria-labelledby="companion-title">
            <h2 id="companion-title">桌面与移动体验</h2>
            <FeatureGrid items={companion} />
          </section>
        </div>
        <ProjectPager currentSlug="starbot" maxWidthClass="max-w-[1040px]" />
        <footer className={styles.footer}>
          <a href={repo + "/blob/main/LICENSE"}>源码许可 · PolyForm Noncommercial 1.0.0 ↗</a>
          <a href={repo + "/tree/main/docs/images/desktop"}>查看项目原图 ↗</a>
        </footer>
      </main>
    </LightboxProvider>
  );
}
