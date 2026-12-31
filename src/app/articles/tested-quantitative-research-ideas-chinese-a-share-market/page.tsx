'use client';

import React, { useState, useId } from 'react';
import {
  Check,
  AlertTriangle,
  TrendingUp,
  ShieldAlert,
  Layers,
  Cpu,
  BookOpen,
  CheckSquare,
} from 'lucide-react';
import { ArticleFrame, InfographicSlot } from '@/components/articles/article-frame';
import { MathBlock, InlineMath } from '@/components/articles/math';

/**
 * 术语表（严格源自研究报告）
 */
const GLOSSARY: Record<string, string> = {
  'CH-3':
    '中国三因子模型（Liu, Stambaugh, & Yuan, 2019）：剔除市值最小的 30% A 股（仍保留约 93% 总市值）以消除 IPO 借壳扭曲，并用盈利市值比（E/P）替代账面市值比（B/M）。',
  'CH-4':
    '在 CH-3 基础上加入 PMO（悲观减乐观）换手率情绪因子，更贴合 A 股散户高参与度特征。',
  PMO: 'Pessimistic minus Optimistic（悲观减乐观）：基于换手率构建的情绪因子，与 CH-3 共同构成 CH-4 资产定价基准。',
  ESP: 'Expected Shell Probability（预期壳概率）：Li & Rao（2022）提出的动态过滤指标，用于替代静态 30% 市值截断，剔除借壳上市壳股，构建改进版 CH-3_R 与 CH-4_R 模型。',
  DMA: 'Direct Market Access（多空收益互换）：最高可达 300% 杠杆的市场中性互换结构，在 2024 年 2 月微盘股流动性地震中遭遇集中强制平仓。',
  'T+1':
    'A 股非对称交收制度，禁止当日卖出新买入股票，迫使买方要求开盘价折价补偿。',
  IVOL: '特质波动率（Idiosyncratic Volatility）：个股特有的收益波动；由于中国市场做空受限，IVOL 异象与博彩需求（MAX）独立并存。',
  MAX: '博彩需求代理变量，捕捉极端单日正收益；与美股不同，中国 A 股中 MAX 并不会吸收掉 IVOL 异象。',
  高频因子低频化:
    '从逐笔成交和 1 分钟订单流中挖掘微观行为足迹，再经平滑或深度聚合，用于预测 5 至 20 个交易日截面超额收益。',
  金工:
    '境内卖方券商金融工程研究团队（如华泰、方正、开源证券等），是目前公开渠道中最贴近国内量化私募实盘研发的代理窗口。',
  因子切割论:
    '开源证券（魏建榕）提出的研究框架，按日内交易时段（早盘散户 vs 尾盘机构）、振幅区间或委托单量大小对量价序列进行切片建模。',
  TGD: '时间重心偏离（Time Gravity Deviation）：开源证券提出的日内微观结构因子，可剥离收益结构失真与事件冲击。',
  PortfolioNet:
    '华泰证券提出的端到端神经网络组合优化模块，直接叠加在 GRU AI 量价因子之上联合求解组合权重。',
  AlphaPool:
    '基于强化学习的冗余因子筛选机制，用于在进入实盘前剔除高度共线的候选因子。',
  FaVOR:
    'Factor Validation through Observable Reasoning（2026 年 8 月）：在组合回测前将大模型候选假设拆解为可观测分布统计量（均值、中位数、90 分位、峰度）进行一致性检验。',
  FCM: '模糊 C 均值聚类（Fuzzy C-Means）：基于 1 分钟“聪明钱”资金流对股票进行聚类分组而非传统十分位排序，可显著降低组合波动。',
  PPO: '近端策略优化（Proximal Policy Optimization）：在对 50 个标准化因子进行动态强化学习加权时，训练稳定性显著优于软演员-评论家（SAC）。',
};

interface TermProps {
  id: keyof typeof GLOSSARY;
  children: React.ReactNode;
}

function Term({ id, children }: TermProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();
  const definition = GLOSSARY[id];

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span
        tabIndex={0}
        role="button"
        aria-describedby={open ? tooltipId : undefined}
        aria-expanded={open}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen((prev) => !prev);
          }
        }}
        className="cursor-help border-b border-dashed border-[#A8672E]/70 dark:border-[#D08F52]/70 text-stone-900 dark:text-stone-100 hover:text-[#A8672E] dark:hover:text-[#D08F52] focus:outline-none focus:ring-1 focus:ring-[#A8672E] dark:focus:ring-[#D08F52] rounded-sm transition-colors"
      >
        {children}
      </span>
      {open && definition && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 sm:w-72 max-w-[85vw] p-3 rounded-lg shadow-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-xs leading-relaxed font-sans font-normal text-stone-700 dark:text-stone-200 pointer-events-none"
        >
          <span className="block font-semibold text-[#A8672E] dark:text-[#D08F52] mb-1">
            {id}
          </span>
          {definition}
        </span>
      )}
    </span>
  );
}

const REGULATORY_MILESTONES = [
  {
    date: '2023 年 8 月 28 日',
    milestone: '印花税减半征收',
    constraint: '证券交易印花税从 0.1% 下调至 0.05%',
    implication: '降低周度/双周换手的基础摩擦成本，部分对冲高频差异化收费压力',
    tone: 'positive' as const,
  },
  {
    date: '2024 年 1–7 月',
    milestone: '融券与转融券业务收紧',
    constraint:
      '全面暂停限售股出借（1 月 29 日）；暂停新增转融券规模（2 月 6 日，融券余额下降 24% 至 637 亿元，仅占流通市值 0.1%）；暂停转融券业务（7 月 11 日）',
    implication: '规模化个股做空基本不可行；中性策略只能依赖股指期货并承担基差剧烈波动风险',
    tone: 'negative' as const,
  },
  {
    date: '2024 年 10 月 8 日',
    milestone: '证监会《程序化交易管理规定（试行）》',
    constraint: '强制事前报告资金规模、杠杆、策略类型及软件系统；重大变更须在 5 个交易日内报备',
    implication: '明确程序化交易合法地位，同时将风格漂移与策略变更纳入常态化监管',
    tone: 'neutral' as const,
  },
  {
    date: '2025 年 7 月 7 日',
    milestone: '沪深交易所程序化交易实施细则',
    constraint: '高频交易界定为单账户每秒申报/撤单 >300 笔或单日 >20,000 笔；实施差异化收费与异常交易监控',
    implication: '严厉惩罚频繁撤单与低成交率报单消耗；显著利好平滑后的周度/月度超额信号',
    tone: 'negative' as const,
  },
  {
    date: '2025 年 10 月 9 日',
    milestone: '证监会《期货市场程序化交易管理规定（试行）》',
    constraint: '将程序化报告与异常交易监管延伸至期货市场；在明确期货公司风控职责前提下重申 DMA/主机托管规则',
    implication: '股指与商品期货仍可用于 CTA 与对冲，但短窗口密集报单突发行为受到重点关注',
    tone: 'neutral' as const,
  },
  {
    date: '2026 年 1 月 12 日',
    milestone: '沪深股通程序化指引（上交所 2 号 / 深交所 3 号）',
    constraint: '境外北向沪深股通量化投资者全面对齐境内高频交易门槛、报告模板与差异化费率',
    implication: '彻底消除北向通道与境内 WFOE/QFI 之间的监管套利空间',
    tone: 'neutral' as const,
  },
  {
    date: '2026 年 12 月（草案）',
    milestone: '非公开信息交易处罚细则草案',
    constraint: '统一规范包括量化交易在内的非公开信息交易处罚标准（2024 与 2025 年证监会“老鼠仓”案件均达 17 起，显著高于 2023 年的 5 起）',
    implication: '大幅抬升另类数据来源合规审查与内部信息隔离墙的法律要求',
    tone: 'negative' as const,
  },
];

const TESTED_ANOMALIES = [
  {
    name: 'T+1 负隔夜收益执行叠加',
    mechanism:
      'T+1 禁止当日卖出新买入股票，迫使买方要求开盘价折价补偿；该效应在中国债券、期货和 B 股市场中完全消失。',
    evidence:
      'Qiao & Dam（2020）：跨制度期平均隔夜收益为 -0.124% 与 -0.045%；T+1 折价解释了 5.02%–10.04% 的隔夜收益方差。',
    caveats:
      '高换手会吞噬独立策略收益；Quantpedia 建议严格作为低频策略的进出场执行择时叠加使用。',
  },
  {
    name: '结合博彩需求（MAX）的 IVOL 异象',
    mechanism:
      '与美股中 MAX 吸收 IVOL 不同，受散户博彩偏好与做空受限影响，两者在中国 A 股独立并存。',
    evidence:
      '2025 年上海纽约大学实证（1995–2024）：跨 MAX 分组后，市值加权低减高 IVOL 收益从 0.25%（t=0.37）跃升至 2.27%（t=7.82）；高 MAX 组均值达 9.98% 对比 2.52%。',
    caveats:
      '单一低 Beta 效应多为同期相关而非预测能力；建议将 IVOL 与 MAX 双重排序，并警惕科技风险偏好行情中的回撤。',
  },
  {
    name: '受套利限制的资产增长异象（AGR）',
    mechanism:
      '散户乐观情绪推高激进扩张公司估值，做空摩擦推迟价格纠偏，直至后续业绩不及预期才发生反转。',
    evidence:
      '2013–2023 年 A 股实证研究：负向 AGR-收益关系在财报窗口集中反转，且在高 IVOL 股票中显著更强。',
    caveats: '在融券受限背景下，最适合作为多头指增组合的排雷负向筛选或低配信号。',
  },
  {
    name: '改进版动量（CH-MOM 与稳定换手动量）',
    mechanism:
      '传统 12-1 价格动量在 A 股因散户过度反应长期表现欠佳；结合换手率稳定性或波动率可有效提纯机构趋势。',
    evidence:
      '2019–2024 年实证评估了沪深 300 与中证 1000 上的换手/IVOL 增强动量；上财 CH-MOM 框架成功提取“缺失的中国动量”。',
    caveats: '部分摘要未披露具体样本外夏普比率；实盘前必须严格验证扣除换手后的净收益。',
  },
  {
    name: '1 分钟“聪明钱”资金流 + FCM 聚类',
    mechanism:
      '知情机构倾向于在有利日内价格发起主动大单；类 Amihud 1 分钟指标可识别知情买盘（较低 SMART 得分）。',
    evidence:
      '1999–2019 年 1 分钟 A 股研究：模糊 C 均值（FCM）聚类胜过传统十分位排序，年化夏普比率达 1.169；大额净主动成交获得显著超额。',
    caveats: '聚类分组比十分位排序波动更低；但样本截止 2019 年，需针对 2023 年后的逐笔机器学习拥挤度重新检验。',
  },
];

type ResourceCategory = '全部' | '学术期刊与预印本' | '卖方金工研报' | '开源框架与博客' | 'YouTube 频道';

const ECOSYSTEM_SOURCES: {
  category: Exclude<ResourceCategory, '全部'>;
  label: string;
  sources: string;
  value: string;
  caveats: string;
}[] = [
  {
    category: '学术期刊与预印本',
    label: '同行评审学术期刊',
    sources:
      'Pacific-Basin Finance Journal、Economic Modelling、Management Science、Journal of Empirical Finance',
    value: '提供最严谨的资产定价基准（CH-3/CH-4 预注册复现、469 异象多重检验门槛、跨制度对比）。',
    caveats: '发表周期滞后 1–3 年；月度低频异象在境内实盘中往往已广为人知。',
  },
  {
    category: '学术期刊与预印本',
    label: '预印本与论文追踪',
    sources: 'arXiv（q-fin.PM / q-fin.ST / q-fin.CP）；QuantDock（quantdock.com）',
    value: '覆盖 2025–2026 前沿大模型因子挖掘（FaVOR、RD-Agent-Quant、Auto-Alpha）、RL 权重分配与 SSRN 中国量化精选。',
    caveats: '未经同行评审；必须以 Qlib Alpha158 为基准严格复现并核查交易费用假设。',
  },
  {
    category: '卖方金工研报',
    label: '境内卖方“金工”研究',
    sources:
      '华泰证券（人工智能系列、PortfolioNet）；方正证券（16 量价与预期因子）；开源证券（魏建榕 — 因子切割论、TGD、北向轮动）',
    value: '最贴近国内量化私募实盘研发的公开窗口——涵盖逐笔 Transformer、行为切片与 2026 实时周/月度跟踪。',
    caveats: '多为中文发布（BigQuant、新浪财经、东方财富、慧博）；卖方因子测试常省略交易费用。',
  },
  {
    category: '开源框架与博客',
    label: '开源代码与数据底座',
    sources: 'Microsoft Qlib & RD-Agent（GitHub）；Baostock；quant-field-notes（GitHub）',
    value: '提供标准化沪深 300/500 回测框架、Alpha158/360 基准、自动化因子挖掘流水线与 A 股异象复现复盘。',
    caveats: 'Qlib 默认远期收益标签必须针对 A 股一字涨跌停不可成交约束进行审计。',
  },
  {
    category: '开源框架与博客',
    label: '实战博客与研究门户',
    sources:
      'Quantpedia；Premia Partners / Rayliant Insights（Dr. Phillip Wool）；QuantSeeker（Substack）；Waylandz Quant Book；BigQuant；知乎/直答',
    value: '将学术论文转为可执行规则、追踪 2026 实时风格轮动、整理 ML 因子笔记、复盘 2024–2026 量化地震并汇总卖方金工 Wiki。',
    caveats: '属于二次综合整理；核心数据与监管条文需回溯原始论文与交易所公告核验。',
  },
  {
    category: 'YouTube 频道',
    label: 'YouTube 视频频道',
    sources: 'Quantopian（@Quantopianvideos — Quant Radio）；Quantpedia（@Quantpedia）；中金官方（@ciccofficial）',
    value: '适合概念启发：上财 CH-MOM 讲解、中国市场策略综述以及中金关于跨境港股/A 股 AI 工作流的圆桌讨论。',
    caveats: '策略深度较浅：目前尚无专注 A 股截面 Alpha 的机构级英文频道；应避开散户预测号或粗放的离岸 FXI 观点。',
  },
];

const CHECKLIST_ITEMS = [
  {
    id: 'universe',
    title: '严格执行 A 股股票池与壳股清洗规范',
    details: [
      '剔除 ST/*ST 特别处理股、上市不足 6 个月的新股，以及停牌或次日一字涨跌停无法成交的标的。',
      '以 CH-3/CH-4（剔除最小 30% 市值或高 ESP 壳股）评估截面超额，而非直接套用未经修改的美股 Fama-French 模型。',
    ],
  },
  {
    id: 'shorting',
    title: '真实建模做空限制与股指期货基差风险',
    details: [
      '鉴于 2024 年起境内融券与转融券暂停，所有因子应优先以纯多头指数增强组合（沪深 300、中证 500、中证 1000）进行验证。',
      '若设计市场中性策略，必须对标 2024 年 10 月“924”行情级别，压测股指期货大幅升水带来的基差挤压风险。',
    ],
  },
  {
    id: 'hft',
    title: '面向高频报单上限与错峰换手进行架构设计',
    details: [
      '确保单账户申报与撤单频率安全低于 >300 笔/秒 及 >20,000 笔/日 红线（北向沪深股通同样适用）。',
      '采用 5 路径错峰周度调仓（华泰风格）或月度平滑（方正风格），计入 ≥0.05% 印花税加滑点，并将 T+1 隔夜折价严格用作执行择时叠加。',
    ],
  },
  {
    id: 'style',
    title: '刚性约束风格漂移并监控跨因子相关性突变',
    details: [
      '对基准指数设置明确的市值与行业暴露偏离上限，杜绝 2024 年 2 月式的微盘股风格漂移。',
      '滚动监控动量、流动性与波动率因子的跨因子相关性；将基本面预期锚（如预期惯性）与正交化微观结构信号结合，以缓冲 2026 年 Q2 至 7 月式的主题急转。',
    ],
  },
  {
    id: 'pit',
    title: '杜绝点时（PIT）财务泄露与大模型预训练污染',
    details: [
      '年报财务数据严格对齐中国 4 月 30 日强制年报披露截止日。',
      '对大模型生成因子及 DeepSeek/BERT 股吧情绪模型，严格审计预训练知识截止时间，防止历史价格信息提前泄露。',
    ],
  },
  {
    id: 'validation',
    title: '在多重检验门槛之上强制实施分布一致性验证',
    details: [
      '要求候选因子在相同时间切分与远期收益标签下，同时通过 A 股多重检验门槛（t > 2.85）并跑赢 Qlib Alpha158 基准。',
      '实盘配置资金前，先执行 FaVOR 风格的可观测分布检验——确认尾部特征与峰度单调性符合经济逻辑假设。',
    ],
  },
];

export default function ArticlePage() {
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory>('全部');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  const filteredSources =
    selectedCategory === '全部'
      ? ECOSYSTEM_SOURCES
      : ECOSYSTEM_SOURCES.filter((item) => item.category === selectedCategory);

  return (
    <ArticleFrame
      slug="tested-quantitative-research-ideas-chinese-a-share-market"
      titleOverride="中国A股量化研究实证全景（2024–2026）"
      descriptionOverride="系统梳理2024至2026年中国A股市场高置信度量化实证研究：涵盖本土去壳定价模型（CH-3/CH-4）、高频因子低频化与行为切割、逐笔Transformer与端到端组合优化，以及大模型闭环因子挖掘与可观测分布验证。"
    >
      <div className="space-y-12 sm:space-y-14 text-stone-800 dark:text-stone-200 font-sans antialiased selection:bg-[#A8672E]/20 dark:selection:bg-[#D08F52]/30">
        {/* 执行摘要：核心数据行、关键结论与中美市场对比 */}
        <section className="space-y-6 border-b border-stone-200 dark:border-stone-800 pb-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">
                22.25%
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-snug">
                中证 500 净超额收益（<span className="font-mono tabular-nums">IR 1.53</span>），<Term id="FaVOR">FaVOR</Term> 大模型因子对比标普 500 的{' '}
                <span className="font-mono tabular-nums">11.23%</span>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#BC4128] dark:text-[#E2694A]">
                37 / 469
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-snug">
                在 <span className="font-mono tabular-nums">t &gt; 2.85</span> 门槛下，仅{' '}
                <span className="font-mono tabular-nums">8%</span> 的复现异象能通过{' '}
                <Term id="CH-3">CH-3</Term> 风险调整
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#A8672E] dark:text-[#D08F52]">
                &gt;300/秒
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-snug">
                证监会高频交易红线（或单日 <span className="font-mono tabular-nums">&gt;20,000</span> 笔/账户），境内与北向沪深股通全面对齐
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
                ~71 家
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-snug">
                管理规模超 <span className="font-mono tabular-nums">100 亿</span> 境内量化私募（2026 年 4 月），2025 年平均收益{' '}
                <span className="font-mono tabular-nums">~33%</span>
              </div>
            </div>
          </div>

          {/* 核心研究结论 */}
          <div className="p-5 sm:p-6 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
            <h2 className="font-serif text-lg font-normal text-stone-900 dark:text-stone-100">
              核心研究结论
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-stone-700 dark:text-stone-300 list-disc pl-5 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
              <li>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">
                  四大高置信度 Alpha 支柱：
                </strong>
                本土化资产定价基准（<Term id="CH-3">CH-3</Term>/<Term id="CH-4">CH-4</Term>）、
                <Term id="高频因子低频化">高频因子低频化</Term>微观结构行为切割、逐笔分层注意力 Transformer 与端到端神经网络组合优化，以及带可观测分布验证的闭环大模型多智能体因子挖掘。
              </li>
              <li>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">
                  哪些老办法已经失效：
                </strong>
                经历 2024&ndash;2026 年三次剧烈回撤及高频/融券刚性法规落地后，无约束微盘股风格漂移、高杠杆{' '}
                <Term id="DMA">DMA</Term> 中性互换以及高报单撤单消耗型策略已难以为继。
              </li>
              <li>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">
                  研究信息源需分级加权：
                </strong>
                同行评审期刊提供最严谨的统计基准；基于微软 Qlib 的 arXiv{' '}
                <span className="font-mono text-xs sm:text-sm">q-fin</span> 预印本锚定开源 ML 评测；境内券商{' '}
                <Term id="金工">金工</Term> 研报最贴近实盘工作流（但常省略交易费用）；英文 YouTube 频道深度较浅，仅适合概念启发。
              </li>
            </ul>
          </div>

          {/* 对比卡片：中国 A 股 vs. 美国股市 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[#A8672E] dark:bg-[#D08F52]"
                  aria-hidden="true"
                />
                <span>中国 A 股市场（中证 500）</span>
              </div>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                <li>
                  清华五道口 20 年样本中，年均股票换手率高达{' '}
                  <span className="font-mono tabular-nums font-semibold text-stone-900 dark:text-stone-100">
                    6.53 倍
                  </span>
                  。
                </li>
                <li>
                  散户持续高参与度、非对称 <Term id="T+1">T+1</Term> 制度、日内涨跌停限制与刚性做空约束使截面异象空间长期保持宽阔。
                </li>
                <li>
                  相同 Qlib <Term id="FaVOR">FaVOR</Term> 大模型回测框架斩获{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">
                    22.25%
                  </span>{' '}
                  净超额收益（<span className="font-mono tabular-nums">IR 1.53</span>）。
                </li>
              </ul>
            </div>
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <span
                  className="inline-block w-2 h-2 rounded-sm bg-stone-400 dark:bg-stone-500"
                  aria-hidden="true"
                />
                <span>美国股票市场（标普 500 基准）</span>
              </div>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-stone-400 dark:marker:text-stone-500">
                <li>
                  同一 20 年对比窗口内，年均股票换手率仅为{' '}
                  <span className="font-mono tabular-nums font-semibold text-stone-900 dark:text-stone-100">
                    2.38 倍
                  </span>
                  。
                </li>
                <li>
                  更高的机构持股占比、便捷的日内做空机制及无涨跌停限制大幅压缩了截面收益离散度。
                </li>
                <li>
                  相同 Qlib <Term id="FaVOR">FaVOR</Term> 大模型框架净超额收益为{' '}
                  <span className="font-mono tabular-nums font-semibold text-stone-900 dark:text-stone-100">
                    11.23%
                  </span>{' '}
                  （<span className="font-mono tabular-nums">IR 1.13</span>）&mdash;仅约为中证 500 的一半。
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 内联信息图 */}
        <InfographicSlot alt="中国A股量化研究实证全景（2024–2026）信息图" />

        {/* 第一部分：2024–2026 市场运行制度 */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
              2024&ndash;2026 市场运行制度：三次剧烈冲击、拥挤度与监管护栏
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
              任何 A 股历史回测都必须经过 2024 年初至 2026 年底定型的制度框架检验：包括三次暴露潜在拥挤与对冲脆弱性的极端回撤，以及针对报单速率与融券做空的法定硬约束。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                  2024 年 2 月
                </span>
                <AlertTriangle className="w-4 h-4 text-[#BC4128] dark:text-[#E2694A]" />
              </div>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                微盘股与 DMA 量化地震
              </h3>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                <li>对标中证 500 的指增基金严重漂移至流动性匮乏的中证 2000 与微盘股。</li>
                <li>
                  国家队买入大盘 ETF 叠加“雪球”产品集中敲入，导致微盘流动性枯竭；最高达{' '}
                  <span className="font-mono tabular-nums">300%</span> 杠杆的 <Term id="DMA">DMA</Term>{' '}
                  产品被迫集中平仓，直至 2 月 8 日中央汇金出手买入中证 2000 ETF。
                </li>
                <li>
                  2 月 19 日灵均开盘一分钟卖出 <span className="font-mono tabular-nums">25.67 亿元</span>（约{' '}
                  <span className="font-mono tabular-nums">3.6 亿美元</span>），被限制交易 3 日，直接加速程序化监管立法。
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                  2024 年 10 月
                </span>
                <ShieldAlert className="w-4 h-4 text-[#BC4128] dark:text-[#E2694A]" />
              </div>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                “924” 刺激行情基差挤压
              </h3>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                <li>爆发式急涨行情叠加交易所报单系统拥堵冲击成交路由。</li>
                <li>股指期货迅速转为陡峭升水，重创市场中性策略的空头对冲端。</li>
                <li>行业追踪普遍认为此次基差挤压促使头部量化私募幻方彻底退出市场中性产品线。</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                  2026 年 7 月
                </span>
                <TrendingUp className="w-4 h-4 text-[#BC4128] dark:text-[#E2694A]" />
              </div>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                AI 因子相关性冲击
              </h3>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                <li>
                  自动化机器学习模型在 2026 年上半年过度漂移至科技股暴露；全球 AI 抛售令多头量化平均回撤{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-17%</span>。
                </li>
                <li>动量、流动性与波动率因子跨因子相关性飙升，短暂抹平多因子分散效应。</li>
                <li>
                  截至 2026 年 8 月 7 日当周，<span className="font-mono tabular-nums">692</span> 只量化私募单周强势反弹{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+9.1%</span>。
                </li>
              </ul>
            </div>
          </div>

          {/* 监管里程碑表格 */}
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
              <h3 className="font-serif text-base font-normal text-stone-900 dark:text-stone-100">
                证监会与交易所监管护栏总览
              </h3>
              <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
                境内与北向沪深股通
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/60 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <th className="py-3 px-4 whitespace-nowrap">生效日期</th>
                    <th className="py-3 px-4">监管里程碑</th>
                    <th className="py-3 px-4">核心约束与红线阈值</th>
                    <th className="py-3 px-4">策略与研发影响</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {REGULATORY_MILESTONES.map((row) => (
                    <tr
                      key={row.milestone}
                      className="hover:bg-stone-50/80 dark:hover:bg-stone-800/40 transition-colors align-top"
                    >
                      <td className="py-3.5 px-4 font-mono tabular-nums text-xs whitespace-nowrap text-stone-600 dark:text-stone-400">
                        {row.date}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-stone-900 dark:text-stone-100">
                        <span
                          className={
                            row.tone === 'positive'
                              ? 'text-[#1D8A70] dark:text-[#3CBF9C]'
                              : row.tone === 'negative'
                                ? 'text-[#BC4128] dark:text-[#E2694A]'
                                : 'text-stone-900 dark:text-stone-100'
                          }
                        >
                          {row.milestone}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-stone-700 dark:text-stone-300 leading-relaxed">
                        {row.constraint}
                      </td>
                      <td className="py-3.5 px-4 text-stone-600 dark:text-stone-400 leading-relaxed">
                        {row.implication}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 机构资金回流 */}
          <div className="p-4 sm:p-5 rounded-xl bg-stone-100/80 dark:bg-stone-900/70 border border-stone-200 dark:border-stone-800">
            <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-5 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
              <li>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">
                  全球配置资金回暖（法国巴黎银行，2026 年 2 月）：
                </strong>{' '}
                2025 年有 <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">9%</span>{' '}
                受访机构配置了中国主题对冲基金，2026 年计划配置比例升至{' '}
                <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">14%</span>，彻底扭转 2023 年{' '}
                <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">42%</span> 净减持态势。
              </li>
              <li>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">
                  境内量化规模扩张（Waylandz Quant Book）：
                </strong>{' '}
                截至 2026 年一季度，50 亿以上境内量化管理人合计规模突破{' '}
                <span className="font-mono tabular-nums font-semibold text-stone-900 dark:text-stone-100">
                  1.8 万亿元人民币
                </span>
                ；百亿量化私募从 2025 年底的 <span className="font-mono tabular-nums">55</span> 家增至 2026 年 4 月的约{' '}
                <span className="font-mono tabular-nums">71</span> 家，自 2025 年 7 月起数量首次超过百亿主观私募。
              </li>
            </ul>
          </div>
        </section>

        {/* 第二部分：结构性资产定价与异象 */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
              结构性资产定价与经得起多重检验的异象
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
              将美股 Fama-French 因子直接照搬至 A 股会因 IPO 借壳“壳股”产生严重度量误差，因此本土化因子构建与高门槛多重检验不可或缺。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                中国本土因子定价模型
              </h3>
              <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                <li>
                  <Term id="CH-3">CH-3</Term> 与 <Term id="CH-4">CH-4</Term>（LSY 2019）：剔除最小{' '}
                  <span className="font-mono tabular-nums">30%</span> A 股（保留约{' '}
                  <span className="font-mono tabular-nums">93%</span> 总市值），用 E/P 替代 B/M 并加入{' '}
                  <Term id="PMO">PMO</Term> 换手率情绪因子。<em>Pacific-Basin Finance Journal</em>（2025/2026）预注册复现证实每个 LSY 因子均具增量解释力。
                </li>
                <li>
                  动态壳股过滤（<Term id="ESP">ESP</Term>）：Li &amp; Rao（<em>Economic Modelling</em>）以预期壳概率替代静态 30% 截断线，构建适配注册制的{' '}
                  <span className="font-mono text-xs">CH-3_R</span> 与{' '}
                  <span className="font-mono text-xs">CH-4_R</span>。
                </li>
                <li>
                  投资者结构 PCA（2003.07&ndash;2025.12）：10 个持仓结构因子的前三个主成分即可解释{' '}
                  <span className="font-mono tabular-nums font-semibold text-stone-900 dark:text-stone-100">
                    78.9%
                  </span>{' '}
                  总方差（PC1 <span className="font-mono tabular-nums">39.8%</span>、PC2{' '}
                  <span className="font-mono tabular-nums">22.8%</span>、PC3{' '}
                  <span className="font-mono tabular-nums">16.3%</span>）。
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                多重检验淘汰率与拥挤衰减
              </h3>
              <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                <li>
                  清华五道口 / <em>Management Science</em> 在主板分位与市值加权下复现{' '}
                  <span className="font-mono tabular-nums">469</span> 个异象，设定严格多重检验门槛{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#BC4128] dark:text-[#E2694A]">
                    t &gt; 2.85
                  </span>
                  （5% 一类错误、6% 二类错误、19% 赔率比）。
                </li>
                <li>
                  存活漏斗：<span className="font-mono tabular-nums">104</span> 个原始显著 &rarr;{' '}
                  <span className="font-mono tabular-nums">103</span> 个通过 CAPM 调整 &rarr; 仅{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#BC4128] dark:text-[#E2694A]">
                    37 个（8%）
                  </span>{' '}
                  在 <Term id="CH-3">CH-3</Term> 调整后仍具显著 Alpha。
                </li>
                <li>
                  发现后拥挤衰减：实证表明在量化基金持股比例更高的股票中，A 股异象收益缩水尤为明显。
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-stone-200 dark:border-stone-800">
              <h3 className="font-serif text-base font-normal text-stone-900 dark:text-stone-100">
                五大具实战价值的 A 股结构与行为异象
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/60 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <th className="py-3 px-4">实证异象</th>
                    <th className="py-3 px-4">A 股特有机制</th>
                    <th className="py-3 px-4">核心实证数据</th>
                    <th className="py-3 px-4">落地角色与注意事项</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {TESTED_ANOMALIES.map((item) => (
                    <tr
                      key={item.name}
                      className="hover:bg-stone-50/80 dark:hover:bg-stone-800/40 transition-colors align-top"
                    >
                      <td className="py-3.5 px-4 font-semibold text-stone-900 dark:text-stone-100 min-w-[11rem]">
                        {item.name}
                      </td>
                      <td className="py-3.5 px-4 text-stone-700 dark:text-stone-300 leading-relaxed min-w-[14rem]">
                        {item.mechanism}
                      </td>
                      <td className="py-3.5 px-4 text-stone-700 dark:text-stone-300 leading-relaxed text-xs min-w-[15rem]">
                        {item.evidence}
                      </td>
                      <td className="py-3.5 px-4 text-stone-600 dark:text-stone-400 leading-relaxed min-w-[14rem]">
                        {item.caveats}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 第三部分：高频因子低频化与深度学习流水线 */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
              高频因子低频化（“金工”）与深度学习流水线
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
              由于高频监管惩罚 <span className="font-mono tabular-nums">&gt;300</span> 笔/秒 报单且印花税按单边{' '}
              <span className="font-mono tabular-nums">0.05%</span> 征收，境内 <Term id="金工">金工</Term>{' '}
              团队开创了 <Term id="高频因子低频化">高频因子低频化</Term> 范式&mdash;从逐笔/1 分钟数据提取足迹，预测{' '}
              <span className="font-mono tabular-nums">5</span> 至{' '}
              <span className="font-mono tabular-nums">20</span> 日截面超额收益。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-5 sm:p-6 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[#A8672E] dark:bg-[#D08F52]"
                  aria-hidden="true"
                />
                <Layers className="w-4 h-4" />
                <span>可解释路线 &middot; 行为金融因子切割</span>
              </div>
              <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100">
                方正金工与开源金工因子库
              </h3>
              <ul className="space-y-2.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    方正 16 个量价因子（2026 年 3 月报告，2013&ndash;2025）：
                  </strong>
                  包含 <span className="font-mono tabular-nums">15</span> 个分钟级 +{' '}
                  <span className="font-mono tabular-nums">1</span> 个日频（“球队硬币”），剔除 ST/北交所及上市不足 6 个月股票并月度平滑。所有 16 个单因子均报告{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">
                    |月度 RankICIR| &gt; 3.5
                  </span>
                  。
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    行为原语：
                  </strong>
                  成交放量（“适度冒险”）、成交潮汐（“完整潮汐”）、波动率的波动率衡量模糊厌恶（“云开雾散”）、极端收益显著性扭曲（“草木皆兵”）、大单后跟随效应（“待人解救”）、流动性弹性（“暗流涌动”）与周期性（“水滴石穿”）。
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    基本面锚定：
                  </strong>
                  搭配“真知灼见”与“预期惯性”两大预期因子，其中“预期惯性”净值增长稳健、无大幅回撤。
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    开源 <Term id="因子切割论">因子切割论</Term>（魏建榕）：
                  </strong>
                  按早盘散户 vs 尾盘机构、振幅区间与单量大小切片。代表成果包括 <Term id="TGD">TGD</Term>（月度 RankIC{' '}
                  <span className="font-mono tabular-nums">~0.10</span>）、北向资金流与持仓轮动、“追涨杀跌”识别器以及优选金股（2025 上半年跑赢中证 500{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+8.7%</span>，6 月单月绝对收益{' '}
                  <span className="font-mono tabular-nums">5.4%</span>）。
                </li>
              </ul>
            </div>

            <div className="p-5 sm:p-6 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C]">
                <span
                  className="inline-block w-2 h-2 rounded-sm bg-[#1D8A70] dark:bg-[#3CBF9C]"
                  aria-hidden="true"
                />
                <Cpu className="w-4 h-4" />
                <span>深度学习路线 &middot; 逐笔 Transformer 与神经优化</span>
              </div>
              <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100">
                华泰人工智能 93 号与 PortfolioNet
              </h3>
              <ul className="space-y-2.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    双分支逐笔 Transformer（2025 年 7&ndash;8 月）：
                  </strong>
                  以 <span className="font-mono tabular-nums">40</span> 天历史预测未来{' '}
                  <span className="font-mono tabular-nums">10</span> 日超额收益（3 个随机种子平均降低方差）：
                  <ul className="mt-1.5 space-y-1 list-disc pl-4 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                    <li>
                      <em>多维 K 线资金流分支：</em>同时构建 8 根 30 分钟时间 K 线、逐笔 K 线与成交量 K 线，输入双层分层注意力 Transformer。
                    </li>
                    <li>
                      <em>事件驱动分支：</em>识别大单冲击、日内高点与日内低点，通过时序与跨事件注意力编码。
                    </li>
                  </ul>
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    中证 1000 指增融合（2017.01&ndash;2025.06）：
                  </strong>
                  年化超额收益{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">
                    19.92%
                  </span>{' '}
                  （<span className="font-mono tabular-nums">IR 4.04</span>），采用 5 条错峰日度调仓路径稳定换手。
                  <em>注意：</em>全 A RankIC 测试未扣除交易费用，且未披露沪深 300/中证 500 同期超额。
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    <Term id="PortfolioNet">PortfolioNet</Term>（2024 年 10 月）：
                  </strong>
                  在 GRU 因子上叠加端到端神经优化器，2020.11&ndash;2024.09 年化超额分别提升{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+3.70%</span>（沪深 300）与{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+5.92%</span>（中证 1000）；2024 年截至 9 月分别增厚{' '}
                  <span className="font-mono tabular-nums">+2.85%</span> /{' '}
                  <span className="font-mono tabular-nums">+9.55%</span> /{' '}
                  <span className="font-mono tabular-nums">+7.40%</span>。
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    GPU 遗传规划与 <Term id="AlphaPool">AlphaPool</Term>：
                  </strong>
                  多目标 GPU 搜索结合强化学习去冗余；2026 年 4 月更新进一步确认分钟级辅助特征显著提升中证 1000 深度学习效果。
                </li>
              </ul>
            </div>
          </div>

          {/* 2026 实盘现实检验 */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-normal text-stone-900 dark:text-stone-100">
              2026 实盘现实检验：指数分化与剧烈风格切换
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">
                  <span
                    className="inline-block w-2 h-2 rounded-full bg-[#A8672E] dark:bg-[#D08F52]"
                    aria-hidden="true"
                  />
                  <span>2026 Q1（截至 3 月 20 日）&middot; 方正跟踪</span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs text-stone-500 dark:text-stone-400">十分组多空收益</div>
                    <div className="font-mono tabular-nums text-xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C] mt-0.5">
                      +5.24%
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs text-stone-500 dark:text-stone-400">纯多头超额收益</div>
                    <div className="font-mono tabular-nums text-xl font-semibold text-stone-900 dark:text-stone-100 mt-0.5">
                      +0.92%
                    </div>
                  </div>
                </div>
                <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-stone-400 dark:marker:text-stone-500">
                  <li>
                    指数分化：沪深 300 指增{' '}
                    <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+3.09%</span>、中证 2000 指增{' '}
                    <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+2.54%</span>，而中证 500（
                    <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-0.26%</span>）与中证 1000（
                    <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-0.03%</span>）滞涨。
                  </li>
                  <li>
                    基本面领跑：预期惯性年内{' '}
                    <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+3.62%</span>（近 12 个月{' '}
                    <span className="font-mono tabular-nums">+17.33%</span>），分析师预期调整{' '}
                    <span className="font-mono tabular-nums">+3.82%</span>，市值风格{' '}
                    <span className="font-mono tabular-nums">+3.87%</span>。
                  </li>
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                  <span
                    className="inline-block w-2 h-2 rounded-sm bg-[#BC4128] dark:bg-[#E2694A]"
                    aria-hidden="true"
                  />
                  <span>2026 Q2 &middot; Premia / Rayliant 风格切换（30.2pp 剪刀差）</span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs text-stone-500 dark:text-stone-400">新经济引擎（科技/成长）</div>
                    <div className="font-mono tabular-nums text-xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C] mt-0.5">
                      +18.9%
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs text-stone-500 dark:text-stone-400">基石经济（价值/低波）</div>
                    <div className="font-mono tabular-nums text-xl font-semibold text-[#BC4128] dark:text-[#E2694A] mt-0.5">
                      -11.3%
                    </div>
                  </div>
                </div>
                <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-stone-400 dark:marker:text-stone-500">
                  <li>
                    受 AI 算力热潮推动（同期沪深 300 人民币计价上涨 <span className="font-mono tabular-nums">+12.8%</span>；该季报未单独披露红利、质量与动量数据）。
                  </li>
                  <li>
                    此次二季度科技大涨直接先于 7 月全球 AI 抛售（量化平均回撤{' '}
                    <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-17%</span>），凸显无约束行业 Beta 暴露的巨大隐患。
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 第四部分：大模型因子挖掘与强化学习 */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
              大模型因子挖掘、多智能体验证与强化学习
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
              基于微软 Qlib 的开源 arXiv <span className="font-mono text-xs sm:text-sm">q-fin</span> 研究已从暴力符号搜索全面转向带可观测分布验证的闭环大模型多智能体挖掘。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <span
                  className="inline-block w-2 h-2 rounded-sm bg-stone-400 dark:bg-stone-500"
                  aria-hidden="true"
                />
                <span>上一代范式 &middot; 符号与早期 RL 搜索</span>
              </div>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-stone-400 dark:marker:text-stone-500">
                <li>遗传规划、<em>AlphaGen</em> 与 <em>AlphaForge</em> 主要依赖暴力公式搜索。</li>
                <li>容易生成听起来合理、靠运气通过样本内 IC 筛选，但并未真正刻画假设市场状态的伪因子。</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C]">
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C]"
                  aria-hidden="true"
                />
                <span>2025&ndash;2026 前沿 &middot; 闭环多智能体大模型</span>
              </div>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    RD-Agent-Quant（2025）：
                  </strong>
                  在统一假设-代码闭环中联合优化公式因子与下游模型（如沪深 300 上的 LightGBM）。
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    Alpha-GPT 与 AlphaAgent（2025）：
                  </strong>
                  引入正则化探索以保持假设一致性并延缓衰减；2026 年 2 月自进化智能体将沪深 300 因子归纳为隔夜/集合竞价、振幅波动结构、趋势/流动性重估及衰竭反转四大支柱。
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    <Term id="FaVOR">FaVOR</Term>（2026 年 8 月）：
                  </strong>
                  高温度生成假设 + 低温度验证均值、中位数、<span className="font-mono text-xs">q90</span> 与峰度&mdash;在回测前直接淘汰尾部行为与经济逻辑自相矛盾的因子。
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">
                沪深 300 基准校验 &middot; 经典手工 vs. 大模型图搜索
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1 font-mono tabular-nums">
                <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                  <div className="text-xs font-sans text-stone-500 dark:text-stone-400">Qlib Alpha158</div>
                  <div className="text-sm font-semibold text-stone-900 dark:text-stone-100 mt-1">
                    IC 0.0320
                  </div>
                  <div className="text-xs text-stone-600 dark:text-stone-400">RankICIR 0.5668</div>
                </div>
                <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                  <div className="text-xs font-sans text-stone-500 dark:text-stone-400">
                    CosmosAlpha (LLM)
                  </div>
                  <div className="text-sm font-semibold text-stone-900 dark:text-stone-100 mt-1">
                    IC 0.0324
                  </div>
                  <div className="text-xs text-stone-600 dark:text-stone-400">RankICIR 0.5670</div>
                </div>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                在沪深 300 大盘股上，经典手工因子库 Alpha158 表现几乎与高算力大模型图搜索 CosmosAlpha 不相上下（AIQuantForge 评测）。
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                仿真到实盘衰减 &middot; 2025 年 7 月 arXiv 研究
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1 font-mono tabular-nums">
                <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                  <div className="text-xs font-sans text-stone-500 dark:text-stone-400">
                    合成面板（3,000 股）
                  </div>
                  <div className="text-lg font-semibold text-stone-900 dark:text-stone-100 mt-1">
                    Sharpe 2.05
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                  <div className="text-xs font-sans text-stone-500 dark:text-stone-400">
                    真实 A 股（2022&ndash;24）
                  </div>
                  <div className="text-lg font-semibold text-[#BC4128] dark:text-[#E2694A] mt-1">
                    Sharpe 1.63
                  </div>
                </div>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                从校准后的 3,000 只股票合成面板迁移至真实 A 股数据时，年化夏普比率衰减约 <span className="font-mono tabular-nums">20%</span>。
              </p>
            </div>
          </div>

          {/* 暗色 KaTeX 公式面板 */}
          <div className="space-y-4">
            <div className="p-5 sm:p-6 rounded-xl bg-[#14171B] dark:bg-[#05070A] text-white border border-stone-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#D08F52]">
                  状态感知强化学习因子加权 &middot; 2025 年 9 月 arXiv（<Term id="PPO">PPO</Term>）
                </span>
                <span className="text-xs font-mono text-stone-400">
                  50 个标准化因子 &middot; L1 归一化
                </span>
              </div>

              <div className="space-y-1 text-white">
                <MathBlock
                  math={String.raw`P_t^{\text{regime}} = \lambda_{\text{reg}} \cdot |p_t| \cdot \mathbb{I}\!\left(\operatorname{sign}(p_t) \neq \text{regime}_t\right)`}
                />
                <MathBlock
                  className="text-stone-300 text-sm"
                  math={String.raw`\text{regime}_t = \mathbb{I}\!\left(\text{MA}_{20,t} > \text{MA}_{100,t}\right), \qquad \text{exposure\_scale} = \min\!\left(2,\; \frac{\text{target\_vol}}{\text{annual\_vol}}\right)`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-stone-800 text-xs font-mono text-stone-300">
                <div>
                  <span className="text-[#3CBF9C]">算法选择：</span>对 50 个因子加权时，
                  <span className="text-white">PPO</span> 训练稳定性显著优于 SAC。
                </div>
                <div>
                  <span className="text-[#3CBF9C]">开仓过滤：</span>仅在滚动 126 日上下四分位（
                  <span className="text-white">Q0.75</span> / <span className="text-white">Q0.25</span>）外交易。
                </div>
                <div>
                  <span className="text-[#D08F52]">惩罚项作用：</span>当头寸方向{' '}
                  <InlineMath math="p_t" className="text-white" /> 与 20/100 日均线趋势背离时施加惩罚。
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2">
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                中文散户舆情 NLP（股吧论坛与 DeepSeek）
              </h3>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                <li>
                  散户评论情绪建模已从 BERT+BiGRU+Self-Attention 演进至开源推理大模型（如{' '}
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">DeepSeek</strong>
                  ），将中文财经文本映射至个股超额收益的预测精度显著提高。
                </li>
                <li>
                  <span className="text-[#BC4128] dark:text-[#E2694A] font-medium">
                    作者明确警示的三大实盘隐患：
                  </span>
                  预训练数据污染（提前泄露历史价格走势）、推理逻辑幻觉，以及真实机构交易摩擦约束。
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 第五部分：实战研究信息源生态 */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">
                <BookOpen className="w-4 h-4" />
                <span>信息源可靠度与研究摄取</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
                精选量化研究生态地图
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label="按分类筛选研究资源"
            >
              {(
                ['全部', '学术期刊与预印本', '卖方金工研报', '开源框架与博客', 'YouTube 频道'] as ResourceCategory[]
              ).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                      active
                        ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-950 border-stone-900 dark:border-stone-100'
                        : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400 border-stone-200 dark:border-stone-800 hover:border-[#A8672E] dark:hover:border-[#D08F52]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/60 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <th className="py-3 px-4 whitespace-nowrap">分类</th>
                    <th className="py-3 px-4">具体渠道 / 平台</th>
                    <th className="py-3 px-4">核心研究价值</th>
                    <th className="py-3 px-4">获取与可靠度提示</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {filteredSources.map((row) => (
                    <tr
                      key={row.label}
                      className="hover:bg-stone-50/80 dark:hover:bg-stone-800/40 transition-colors align-top"
                    >
                      <td className="py-3.5 px-4 font-semibold text-[#A8672E] dark:text-[#D08F52] whitespace-nowrap">
                        {row.label}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-stone-900 dark:text-stone-100 min-w-[13rem]">
                        {row.sources}
                      </td>
                      <td className="py-3.5 px-4 text-stone-700 dark:text-stone-300 leading-relaxed min-w-[15rem]">
                        {row.value}
                      </td>
                      <td className="py-3.5 px-4 text-stone-600 dark:text-stone-400 leading-relaxed min-w-[14rem]">
                        {row.caveats}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 第六部分：A 股量化回测实施检查清单 */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C]">
                <CheckSquare className="w-4 h-4" />
                <span>回测系统审计</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
                A 股量化回测实施检查清单
              </h2>
            </div>
            <div className="font-mono tabular-nums text-xs text-stone-500 dark:text-stone-400">
              已核验 {completedCount} / {CHECKLIST_ITEMS.length} 项
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CHECKLIST_ITEMS.map((item) => {
              const checked = !!checkedItems[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleChecklist(item.id)}
                  aria-pressed={checked}
                  className={`text-left p-5 rounded-xl border transition-colors flex items-start gap-3.5 ${
                    checked
                      ? 'bg-[#1D8A70]/5 dark:bg-[#3CBF9C]/10 border-[#1D8A70]/40 dark:border-[#3CBF9C]/40'
                      : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                      checked
                        ? 'bg-[#1D8A70] dark:bg-[#3CBF9C] border-[#1D8A70] dark:border-[#3CBF9C] text-white dark:text-stone-950'
                        : 'border-stone-300 dark:border-stone-600 bg-transparent'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                  </span>
                  <span className="space-y-2">
                    <span className="block font-serif text-base font-normal text-stone-900 dark:text-stone-100">
                      {item.title}
                    </span>
                    <ul className="space-y-1 text-xs sm:text-sm text-stone-600 dark:text-stone-400 list-disc pl-4 marker:text-stone-400 dark:marker:text-stone-500">
                      {item.details.map((detail) => (
                        <li key={detail} className="leading-relaxed">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
