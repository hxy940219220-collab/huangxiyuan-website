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
  file: "group-chat", title: "把不同模型的助手编入同一项目群",
  caption: "左图勾选群成员。右图设定群目标、各自分工、协同浏览器和群记忆，团队可以按项目调整这些设置。",
  alt: "新建群聊和群聊设置两个实际窗口，分别展示成员选择、群定位、分工、协同浏览器与记忆隔离开关。",
  width: 2880, height: 1056,
};

const handoff: ProductView = {
  file: "channel-handoff", title: "季度发布项目群里的任务交接",
  caption: "Chief 读完简报后拆出三项工作，把第一项交给销售助手。销售助手汇报季度数字后，Avery 追问区域明细，研究助手开始核对数字来源。",
  alt: "产品自带季度发布场景的群聊截图，Chief 分解任务，Sales Outbound 回复，Research 跟进来源，Avery 追问。",
  width: 1620, height: 1170,
};

const operations: ProductView[] = [
  { file: "create-agent-studio", title: "定义每位助手的岗位", caption: "在星友工坊选择角色形象、填写职责并绑定模型。项目组可以分别设置负责检索、撰写或复核的助手。", alt: "星友创建工坊中的星座形象、颜色、角色设定和模型选择界面。", width: 2560, height: 1612 },
  { file: "models-center", title: "按岗位选择模型来源", caption: "模型中心集中配置本机 CLI、第三方 API 和本地模型。组队时可以让不同成员使用不同的模型服务。", alt: "模型中心的本机 Agent 接入界面与第三方模型服务预设列表。", width: 2880, height: 1056 },
  { file: "memory-vault", title: "区分个人经验与项目记忆", caption: "助手可以保存偏好与工作经验，用户可以查看、固定和编辑条目。群设置另有共享记忆和仅在本群使用记忆的选项。", alt: "记忆策略设置和对话中的记忆保存提示。", width: 2880, height: 1056 },
  { file: "marketplace", title: "为助手配置工作工具", caption: "在市集查看工具的连接状态，也可添加自定义 MCP 服务。实际可调用的能力取决于已连接的服务及其授权。", alt: "星友市集的应用连接列表，展示已启用工具和其他可连接的服务。", width: 2200, height: 1362 },
  { file: "schedule-and-usage", title: "安排例行工作，核对模型开销", caption: "在月历里管理定时叮嘱，在用量页按时间段和助手查看 Token 消耗、对话轮次和预估费用。", alt: "定时叮嘱月历和模型用量看板的并排实拍。", width: 2474, height: 796 },
];

const companion: ProductView[] = [
  { file: "profile-and-mobile", title: "手机连接与活动记录", caption: "桌面端管理已配对的手机，个人面板汇总日常使用记录。", alt: "桌面个人资料、年度热力图与手机连接管理页。", width: 2880, height: 1056 },
  { file: "floating-companion", title: "桌面悬浮助手", caption: "从悬浮星友打开快捷操作，切换模型、打开语音或调整显示大小。", alt: "桌面悬浮星友及其模型选择、缩放菜单。", width: 1903, height: 836 },
  { file: "dynamic-island", title: "任务状态与灵动岛", caption: "图中并列了任务状态示意和真实设置界面，可配置内置屏或外接屏的显示方式。", alt: "任务状态示意与 Mac 顶部灵动岛配置界面。", width: 2880, height: 1128 },
  { file: "appearance-and-audio", title: "外观、听写与朗读", caption: "在设置里预览主题、更换操作音效，也可以调整语音输入、任务朗读和启动动画。", alt: "StarBot 外观与声音设置、语音选项及开屏效果组合图。", width: 2880, height: 2032 },
  { file: "zodiac-gallery", title: "十二星座角色图鉴", caption: "十二款角色是助手的视觉身份，方便在会话、群组和悬浮窗口里认出成员。", alt: "StarBot 产品角色图鉴中的十二款软陶星座形象。", width: 2480, height: 1200 },
];

const views = [workspace, group, handoff, ...operations, ...companion];
const gallery = views.map((view) => ({
  src: assets + "/" + view.file + ".webp", alt: view.alt, title: view.title, caption: view.caption,
}));

const stages = [
  ["指派", "确定谁接单", "在群消息开头 @ 指定成员，即可直接交办。普通请求由编排器结合成员职责和对话上下文选择接手者。"],
  ["执行", "拆分与并行", "负责人可以委派子任务或转交所有权。独立任务可以并行，声明使用同一浏览器或重叠工作目录的任务依序执行。"],
  ["交付", "收回结果", "子任务完成后把状态与产出传回负责人。负责人等齐所需结果，再结合各成员的工作回复原请求。"],
  ["干预", "保留人工控制", "运行中可以暂停任务，随后恢复、改派或取消。已有群消息保留，团队可以回看任务的交接过程。"],
];

export const metadata: Metadata = {
  title: title + " | HXY Projects", description,
  alternates: { canonical: "/projects/starbot" },
  openGraph: { title, description, url: "/projects/starbot", type: "website", images: [{ url: gallery[0].src, alt: workspace.alt, width: workspace.width, height: workspace.height }] },
  twitter: { card: "summary_large_image", title, description, images: [gallery[0].src] },
};

function ProductImage({ view, large = false }: { view: ProductView; large?: boolean }) {
  return (
    <LightboxTrigger index={views.indexOf(view)} label={"放大查看" + view.title} className={styles.picture}>
      <Image src={assets + "/" + view.file + ".webp"} alt={view.alt} width={view.width} height={view.height}
        preload={view === workspace} sizes={large ? "(max-width: 760px) 94vw, 1150px" : "(max-width: 760px) 94vw, 560px"} />
    </LightboxTrigger>
  );
}

function FeatureGrid({ items }: { items: ProductView[] }) {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <figure key={item.file}>
          <ProductImage view={item} />
          <figcaption><h3>{item.title}</h3><p>{item.caption}</p></figcaption>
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
        <section className={common.wrap + " " + styles.hero}>
          <div>
            <p className={common.kicker}>Multi-Agent · 桌面工作台</p>
            <h1>StarBot <span>星友</span></h1>
          </div>
          <div>
            <p className={styles.intro}>让多个 AI 助手分头执行，再把结果交回同一个项目群。</p>
            <div className={styles.links}><a href="#architecture" className={common.demoLink}>查看编排架构 ↓</a><a href={repo} className={common.back}>GitHub 源码 ↗</a></div>
          </div>
        </section>
        <figure className={common.wrap + " " + styles.cover}>
          <ProductImage view={workspace} large />
          <figcaption>{workspace.caption}</figcaption>
        </figure>
        <section id="architecture" className={common.wrap + " " + styles.section}>
          <div className={common.demoHeading}><h2>一次群任务如何流转</h2>
            <a className={styles.source} href={repo + "/blob/main/docs/architecture/channels-and-messaging.md"}>查看项目架构文档 ↗</a>
          </div>
          <div className={styles.flow}>{stages.map(([label, name, detail]) => <article key={label}>
            <p className={styles.stageLabel}>{label}</p><h3>{name}</h3><p>{detail}</p>
          </article>)}</div>
          <figure className={styles.team}><ProductImage view={group} large />
            <figcaption><h3>{group.title}</h3><p>{group.caption}</p></figcaption>
          </figure>
          <figure className={styles.handoff}>
            <figcaption>
              <p className={styles.stageLabel}>内置演示 · 季度发布</p>
              <h3>{handoff.title}</h3><p>{handoff.caption}</p>
              <a className={styles.source} href={repo + "/blob/main/src/renderer/stories/channel-story-support.tsx"}>查看演示数据 ↗</a>
            </figcaption>
            <ProductImage view={handoff} />
          </figure>
        </section>
        <section id="operations" className={common.wrap + " " + styles.section}>
          <div className={common.demoHeading}><h2>角色、工具与运行管理</h2><a className={styles.source} href="#companion">桌面与移动体验 ↓</a></div>
          <FeatureGrid items={operations} />
        </section>
        <section id="companion" className={common.wrap + " " + styles.section}>
          <div className={common.demoHeading}><h2>桌面与移动体验</h2></div>
          <FeatureGrid items={companion} />
        </section>
        <ProjectPager currentSlug="starbot" />
        <footer className={common.wrap + " " + common.footer}><p>StarBot 软件版 · 产品实拍、角色图鉴与内置演示</p><a href={repo + "/blob/main/LICENSE"}>源码许可 · PolyForm Noncommercial 1.0.0 ↗</a><a href={repo + "/tree/main/docs/images/desktop"}>查看项目原图 ↗</a></footer>
      </main>
    </LightboxProvider>
  );
}
