/* A股 Alpha — 静态演示站（示例数据，非实时行情） */
(function () {
  'use strict';

  var indices = [
    { name: '上证指数', value: '3,286.41', chg: 0.82 },
    { name: '深证成指', value: '10,512.08', chg: 1.15 },
    { name: '创业板指', value: '2,187.36', chg: -0.31 },
    { name: '沪深300', value: '3,948.20', chg: 0.64 }
  ];

  var sectors = [
    { name: 'AI 算力', chg: 3.82 }, { name: '半导体设备', chg: 2.91 },
    { name: '消费电子', chg: 1.74 }, { name: '白酒', chg: 0.92 },
    { name: '银行', chg: 0.71 }, { name: '证券', chg: 0.55 },
    { name: '新能源车', chg: 0.18 }, { name: '中证500', chg: 0.0 },
    { name: '光伏', chg: -0.48 }, { name: '医药', chg: -0.66 },
    { name: '房地产', chg: -1.12 }, { name: '煤炭', chg: -1.36 }
  ];

  var stocks = [
    { code: '300750', name: '宁德时代', price: 188.5, chg: 1.25, pe: 21.4, roe: 18.6, ind: '新能源', cap: 8280, div: 0.9 },
    { code: '002594', name: '比亚迪', price: 262.3, chg: -0.68, pe: 24.2, roe: 20.1, ind: '新能源', cap: 7620, div: 0.5 },
    { code: '688981', name: '中芯国际', price: 68.42, chg: 2.13, pe: 61.8, roe: 5.4, ind: '半导体', cap: 4480, div: 0 },
    { code: '600036', name: '招商银行', price: 36.8, chg: 0.42, pe: 6.9, roe: 15.8, ind: '银行', cap: 9280, div: 5.2 },
    { code: '600519', name: '贵州茅台', price: 1486.0, chg: -0.35, pe: 22.1, roe: 31.5, ind: '白酒', cap: 18670, div: 3.4 },
    { code: '300308', name: '中际旭创', price: 186.4, chg: 4.12, pe: 46.3, roe: 22.7, ind: 'AI 算力', cap: 2080, div: 0.3 },
    { code: '002371', name: '北方华创', price: 412.18, chg: 2.86, pe: 55.7, roe: 14.2, ind: '半导体', cap: 2200, div: 0.2 },
    { code: '601138', name: '工业富联', price: 27.65, chg: 1.92, pe: 19.8, roe: 16.4, ind: 'AI 算力', cap: 5520, div: 2.1 },
    { code: '600030', name: '中信证券', price: 26.18, chg: 0.88, pe: 14.5, roe: 8.3, ind: '证券', cap: 3880, div: 1.8 },
    { code: '601318', name: '中国平安', price: 52.34, chg: -0.21, pe: 8.7, roe: 12.9, ind: '保险', cap: 9520, div: 4.7 },
    { code: '000333', name: '美的集团', price: 72.6, chg: 0.55, pe: 13.6, roe: 21.8, ind: '家电', cap: 5180, div: 3.6 },
    { code: '600900', name: '长江电力', price: 29.45, chg: 0.14, pe: 20.3, roe: 15.2, ind: '公用事业', cap: 7200, div: 3.1 }
  ];

  var news = [
    { t: '央行开展 3000 亿元 MLF 操作，利率维持不变', d: '12-26' },
    { t: '北向资金今日净买入 42.6 亿元，连续三日净流入', d: '12-26' },
    { t: '某头部券商上调明年 A 股盈利预测', d: '12-26' },
    { t: '新能源车 11 月销量数据出炉，同比增长 18%', d: '12-25' },
    { t: '多家上市公司披露回购计划，合计金额超 50 亿', d: '12-25' },
    { t: '国家统计局：11 月规模以上工业增加值同比增长 5.4%', d: '12-24' },
    { t: '两部门发文支持上市公司并购重组，简化审核流程', d: '12-24' },
    { t: '美股三大指数隔夜收涨，纳指创历史新高', d: '12-23' }
  ];

  var articles = [
    {
      id: 'ai-compute', cat: '行业观察', date: '12-26', read: '8 分钟',
      title: 'AI 算力板块还能走多远？从订单和毛利率两把尺子看',
      summary: '算力链的行情走到现在，争论的核心不是“有没有需求”，而是“钱有没有落到利润表上”。',
      body: [
        ['开头', '过去一年，AI 算力是 A 股最拥挤的赛道之一。光模块、PCB、服务器、液冷，几乎每个细分方向都出现过翻倍股。走到现在，分歧开始出现：需求还在，但估值已经反映了不少预期。要回答“还能走多远”，比看产业链故事更可靠的是两把尺子——订单和毛利率。'],
        ['尺子一：订单能不能持续', '算力链的订单有两个特征：一是集中，头部云厂商和海外大客户占了绝大部分；二是提前。从合同负债和存货的变化，往往能提前一个季度看到订单的方向。如果合同负债连续两个季度增长、存货周转没有明显变慢，说明订单还在落地。'],
        ['尺子二：毛利率会不会被吃掉', '订单多不一定赚钱，产能在扩张阶段往往伴随价格竞争。毛利率能不能守住，取决于产品结构升级速度和行业格局。过去几个季度，光模块龙头的毛利率仍在提升，而部分中低端环节已经出现下滑。这意味着板块内部会持续分化。'],
        ['怎么跟踪', '一、跟踪海外云厂商的资本开支指引；二、关注龙头公司的季度毛利率和合同负债；三、警惕只讲故事、没有实际收入确认的公司。算力不会一天结束，但“闭眼买”的阶段已经过去了。']
      ]
    },
    {
      id: 'cashflow', cat: '财报拆解', date: '12-25', read: '7 分钟',
      title: '三季报里的现金流信号：哪些公司真正赚到了钱',
      summary: '利润表好写，现金流不好编。经营现金流净额和净利润的比值，是筛掉“纸面富豪”的简单办法。',
      body: [
        ['为什么看现金流', '净利润是会计口径，经营现金流是账户口径。很多公司账面利润很好看，但应收账款越拖越长、存货越堆越多，现金收不回来。看三季报，最有价值的不是利润增速，而是利润有没有变成现金。'],
        ['一个简单的比值', '用「经营活动产生的现金流净额 ÷ 净利润」来看：比值长期大于 1，说明利润含金量高；长期低于 0.5，就要警惕收入的真实性。这个比值不需要复杂的计算公式，财报首页就能找到。'],
        ['今年三季报的几个信号', '公用事业、白酒、家电等行业的现金流普遍稳健；部分成长性行业出现利润增长但现金流大幅下滑的情况，多与应收账款和存货上升有关。对于这类公司，要看是季节性因素还是行业普遍现象。'],
        ['结论', '现金流不是万能的，但没有现金流的利润很难持续。筛选公司时可以把它当作第一道闸门，再去看估值和成长性。']
      ]
    },
    {
      id: 'dividend', cat: '策略', date: '12-24', read: '6 分钟',
      title: '红利股还能不能买？用股息率与十年国债的差来算一笔账',
      summary: '红利资产的锚是股息率。对比十年国债收益率，能看出它现在贵不贵。',
      body: [
        ['红利资产的本质', '买红利股，本质是在买一份比国债收益更高、但波动也更大的“息票”。所以判断贵不贵，最直观的尺子是股息率和无风险利率的差值。'],
        ['现在的差值是多少', '目前沪深 300 股息率约 2.31%，十年国债收益率约 2.05%，差值不到 30 个基点。从历史看，这个差值处在偏低位置——意味着红利资产并不便宜。'],
        ['怎么看后面的机会', '未来红利板块的空间，取决于两件事：一是利率会不会继续下行，二是上市公司的分红能不能维持。如果国债收益率继续走低，红利依然有吸引力；如果盈利下滑、分红减少，就要小心。'],
        ['配置思路', '把红利当成组合的稳定器，而不是进攻的矛。分散配置股息稳定、现金流好的行业，避免追高。']
      ]
    },
    {
      id: 'solar', cat: '行业观察', date: '12-23', read: '7 分钟',
      title: '从产能周期看光伏：出清走到哪一步了',
      summary: '光伏的下跌不是因为需求，而是因为产能。产能周期走到哪一步，决定了什么时候能真正反转。',
      body: [
        ['光伏的过去三年', '2023 年以来硅料、硅片、电池片价格一路下探，产业链全线亏损。原因是扩产太快：行业产能增速远高于需求增速。'],
        ['出清的三个信号', '一是开工率：当头部企业的产能也开始停工检修，说明供需开始被动收缩；二是价格：产品价格跌破现金成本之后，继续下跌的空间有限；三是资本开支：行业固定资产投资增速转负，说明没人再扩产。'],
        ['现在的位置', '目前前两个信号已经出现，第三个还在路上。产能出清通常需要几个季度，行业反转往往比预期更晚。'],
        ['投资提醒', '周期行业的底部从来不是一条线，而是一个区域。对普通投资者来说，等行业价格企稳之后再介入，确定性更高。']
      ]
    },
    {
      id: 'consumption', cat: '宏观', date: '12-22', read: '6 分钟',
      title: '消费复苏的三个先行指标，这次真的不一样吗',
      summary: '看消费不要只盯着社零总额，收入、信心、存款三个先行指标更早给出信号。',
      body: [
        ['别只看社零', '社会消费品零售总额是结果，不是原因。消费能不能起来，要看大家有没有钱、敢不敢花。'],
        ['三个先行指标', '一是居民可支配收入增速，二是消费者信心指数，三是居民存款余额的变化。如果收入增速回升、信心指数改善、存款不再大幅增加，消费复苏才算真正确立。'],
        ['当下的状态', '目前三个指标里，前两个有企稳的迹象，第三个还在高位。这说明大家还在攒钱，消费意愿还需要时间修复。'],
        ['结论', '消费股的行情更可能是结构性而非全面性的。必选消费和服务消费的确定性，高于可选消费。']
      ]
    },
    {
      id: 'semiconductor', cat: '深度', date: '12-21', read: '9 分钟',
      title: '半导体设备：国产替代率提升意味着什么',
      summary: '国产替代不是口号，要看订单、验收和毛利。设备周期可能比市场预期更长。',
      body: [
        ['卡在哪里', '半导体设备是半导体产业链中最难的一环。光刻机、刻蚀机、薄膜沉积设备，单台价值高，客户验证周期长。'],
        ['替代率的进展', '从公开的招标数据看，国内晶圆厂设备采购中，国产设备的比例近几年持续提升。刻蚀和薄膜沉积是进展最快的两个环节，光刻仍然是最难突破的环节。'],
        ['对投资者的含义', '设备公司的收入确认往往滞后于订单，从拿到订单到确认收入需要一年左右。这意味着看设备股，要盯新增订单，而不是当期利润。'],
        ['风险', '一是下游扩产放缓；二是研发投入持续增加压制利润；三是外部管制的不确定性。']
      ]
    },
    {
      id: 'ai-app', cat: '深度', date: '12-20', read: '8 分钟',
      title: '为什么说 2027 年是 AI 应用的兑现之年',
      summary: '基础设施投入之后，市场会追问一个问题：谁在用 AI 赚到钱？',
      body: [
        ['从“买算力”到“卖应用”', '2024 以来，AI 的投资主要集中在算力和模型。接下来市场会更关心：谁能把这些能力变成真实的收入和利润。'],
        ['三个观察点', '一是订阅收入增速：是否能形成持续付费；二是渗透率：多少企业客户真正把 AI 用进流程；三是毛利率：软件公司的毛利率是否稳定。'],
        ['兑现年的条件', '只有当应用收入足够覆盖模型和算力的成本，AI 的商业模式才算跑通。这个时间点可能出现在 2027 年前后。'],
        ['投资者视角', '与其押注单一公司，不如关注行业整体的收入结构变化。']
      ]
    },
    {
      id: 'broker', cat: '策略', date: '12-19', read: '5 分钟',
      title: '券商股的行情还能持续吗？从成交额和两融数据看',
      summary: '券商是典型的周期股，成交额和两融余额是其行情的先行指标。',
      body: [
        ['券商的两条命脉', '券商的收入主要来自经纪、投行和自营。其中经纪收入与市场成交额高度相关，自营则与市场涨跌绑定。'],
        ['怎么跟踪', '看两市成交额能否持续放大，看两融余额是否回升，看 IPO 和新发基金的节奏。这三个数据转好，券商股才有持续性。'],
        ['现在的数据', '近期成交额有所回升，但持续性还有待观察。券商股的行情往往是脉冲式的，追高容易被套。'],
        ['策略', '更低风险的做法是等成交额稳定站上一个台阶之后再配置，而不是在放量当天追进去。']
      ]
    }
  ];

  var reports = articles.filter(function (a) { return a.cat === '财报拆解' || a.cat === '深度'; });

  var heatColor = function (v) {
    if (v >= 3) return '#b9342b';
    if (v >= 2) return '#c0392b';
    if (v >= 1) return '#d35400';
    if (v > 0) return '#e67e22';
    if (v === 0) return '#7f8c8d';
    if (v > -1) return '#2e7d32';
    if (v > -2) return '#1b7a4b';
    return '#166a41';
  };

  function pct(v) { return (v > 0 ? '+' : '') + v.toFixed(2) + '%'; }
  function cl(v) { return v > 0 ? 'u' : v < 0 ? 'd' : ''; }
  function num(n) { return n.toLocaleString('zh-CN'); }

  function tickbar() {
    var t = indices.map(function (i) {
      return '<div class="tick"><span>' + i.name + '</span>' + i.value + ' <span class="' + cl(i.chg) + '">' + pct(i.chg) + '</span></div>';
    }).join('');
    return '<div class="tickwrap"><div class="tabs"><b>上证</b> 深成 创业板 沪深300 恒生 科创50</div>' + t + '</div>';
  }

  function heatmap() {
    return sectors.map(function (s) {
      return '<div class="tile" style="background:' + heatColor(s.chg) + '"><b>' + s.name + '</b><span>' + pct(s.chg) + '</span></div>';
    }).join('');
  }

  function articleRow(a, i) {
    return '<li>' + (i != null ? '<span class="rank">' + (i + 1) + '</span>' : '') +
      '<div><a href="#/article/' + a.id + '">' + a.title + '</a><span class="meta">' + a.cat + ' · ' + a.date + '</span></div></li>';
  }

  function homeView() {
    var top5 = articles.slice(0, 5).map(function (a, i) { return articleRow(a, i); }).join('');
    var newsItems = news.slice(0, 5).map(function (n) { return '<li><a>' + n.t + '</a></li>'; }).join('');
    var cards = articles.slice(5, 7).map(function (a) {
      return '<div class="card"><span class="tag">' + a.cat + '</span><h3><a href="#/article/' + a.id + '">' + a.title + '</a></h3><p>' + a.summary + '</p></div>';
    }).join('');
    var flow = [
      ['300308', '+8.62 亿', true], ['002371', '+5.14 亿', true], ['601138', '+4.08 亿', true],
      ['600519', '−2.31 亿', false], ['000333', '+1.42 亿', true]
    ].map(function (f) {
      var s = stockByCode(f[0]);
      return '<tr><td>' + (s ? s.name : f[0]) + '</td><td>' + (s ? s.price : '-') + '</td><td class="r ' + (f[2] ? 'u' : 'd') + '">' + f[1] + '</td></tr>';
    }).join('');
    var watch = getWatch().length ? getWatch() : ['300750', '002594', '688981', '600036'];
    var watchRows = watch.map(function (code) {
      var s = stockByCode(code); if (!s) return '';
      return '<div class="etfrow"><b>' + s.name + ' <span>' + s.code + '</span></b><b class="' + cl(s.chg) + '">' + s.price.toFixed(2) + ' ' + pct(s.chg) + '</b></div>';
    }).join('');
    var analysts = [
      ['老陈看周期', '产能周期与资源品 · 12 篇'], ['小雅的财报课', '财报拆解 · 9 篇'], ['Alpha 策略组', '策略与回测 · 15 篇']
    ].map(function (a) { return '<div class="analyst" style="flex:1;border:1px solid var(--line);border-radius:6px;padding:10px 12px;font-size:12.5px"><b style="display:block;font-size:13.5px">' + a[0] + '</b><span style="color:var(--sub)">' + a[1] + '</span></div>'; }).join('');

    return '<section class="hero"><h1>看懂 A 股，做更聪明的投资</h1><p>穿透公告、财报与行业数据，用清晰的分析框架和可溯源的资讯，看懂每一次市场波动背后的逻辑。</p><a class="cta" href="#/analysis">开始阅读</a></section>' +
      tickbar() +
      '<div class="grid">' +
        '<section><div class="col-head"><b>热门分析</b><span><a href="#/analysis">查看全部 »</a></span></div><ol class="list">' + top5 + '</ol></section>' +
        '<section><div class="col-head"><b>最新资讯</b><span><a href="#/news">全部 »</a></span></div><ul class="list">' + newsItems + '</ul></section>' +
        '<section><div class="col-head"><b>趋势洞察</b><span><a href="#/analysis">更多 »</a></span></div><div class="cards">' + cards + '</div></section>' +
      '</div>' +
      '<div class="stats">' +
        '<div class="stat"><span>上涨 / 下跌</span><b><span class="u">3,241</span> / <span class="d">1,689</span></b></div>' +
        '<div class="stat"><span>涨停 / 跌停</span><b><span class="u">62</span> / <span class="d">8</span></b></div>' +
        '<div class="stat"><span>两市成交额</span><b>11,208 亿</b></div>' +
        '<div class="stat"><span>北向资金</span><b class="u">+42.6 亿</b></div>' +
      '</div>' +
      '<div class="cols2">' +
        '<section class="panel"><div class="col-head"><b>板块热力</b><span><a href="#/sector">全部板块 »</a></span></div><div class="heatgrid">' + heatmap() + '</div></section>' +
        '<div>' +
          '<section class="panel" style="margin-bottom:14px"><div class="col-head"><b>每日复盘</b><span><a href="#/analysis">详细 »</a></span></div><ul class="review"><li><b>指数</b>沪指放量收涨 0.82%，权重搭台、题材唱戏。</li><li><b>主线</b>AI 算力全天领涨，成交集中度回到 12% 以上。</li><li><b>风险</b>尾盘部分高位股跳水，注意情绪分歧。</li></ul></section>' +
          '<section class="panel"><div class="col-head"><b>事件日历</b><span><a href="#/report">更多 »</a></span></div><ul class="cal"><li><span>财报披露 · 宁德时代</span><span class="d">12-27</span></li><li><span>限售解禁 · 某芯片股</span><span class="d">12-28</span></li><li><span>新股申购 · 2 只</span><span class="d">12-29</span></li><li><span>分红除权 · 4 家</span><span class="d">12-30</span></li></ul></section>' +
        '</div>' +
      '</div>' +
      '<div class="mini-grid">' +
        '<section class="panel"><div class="col-head"><b>主力资金净流入</b><span><a href="#/quotes">龙虎榜 »</a></span></div><table class="fin"><tr><th>股票</th><th>现价</th><th class="r">主力净流入</th></tr>' + flow + '</table></section>' +
        '<section class="panel"><div class="col-head"><b>我的自选</b><span><a href="#/watch">管理 »</a></span></div>' + watchRows + '</section>' +
      '</div>' +
      '<div class="mini-grid">' +
        '<section class="panel"><div class="col-head"><b>估值仪表盘</b><span><a href="#/quotes">详情 »</a></span></div><div class="etfrow"><b>沪深300 PE</b><span>12.4x · 近十年 42% 分位</span></div><div class="etfrow"><b>中证500 PE</b><span>23.8x · 近十年 58% 分位</span></div><div class="etfrow"><b>沪深300 股息率</b><span>2.31% vs 十年国债 2.05%</span></div></section>' +
        '<section class="panel"><div class="col-head"><b>分析师专栏</b><span><a href="#/analysis">全部 »</a></span></div><div style="display:flex;gap:12px">' + analysts + '</div></section>' +
      '</div>' +
      '<div class="band"><div><h3>策略回测 · 选股器</h3><p>用你的选股条件跑一遍历史数据，看看这套策略这些年的收益和回撤。</p></div><a class="btn primary" href="#/screener">试用选股器</a></div>';
  }

  var $app, $q;

  function stockByCode(c) { for (var i = 0; i < stocks.length; i++) if (stocks[i].code === c) return stocks[i]; return null; }

  function listView(cat, title, subtitle) {
    var list = cat ? articles.filter(function (a) { return a.cat === cat; }) : articles;
    if (!list.length) list = articles;
    var rows = list.map(function (a) {
      return '<div class="article"><span class="cat">' + a.cat + '</span><h3><a href="#/article/' + a.id + '">' + a.title + '</a></h3><p>' + a.summary + '<span class="meta">' + a.date + ' · 阅读 ' + a.read + '</span></p></div>';
    }).join('');
    return '<div class="page"><div class="page-head"><h1>' + title + '</h1><span>' + (subtitle || list.length + ' 篇文章') + '</span></div>' + rows + '</div>';
  }

  function articleView(id) {
    var a = null;
    for (var i = 0; i < articles.length; i++) if (articles[i].id === id) a = articles[i];
    if (!a) return '<div class="page"><h1>未找到文章</h1></div>';
    var body = a.body.map(function (s) {
      return '<h2>' + s[0] + '</h2><p>' + s[1] + '</p>';
    }).join('');
    return '<div class="article-body"><span class="cat" style="color:var(--orange);font-weight:700;font-size:12px">' + a.cat + '</span><h1>' + a.title + '</h1>' +
      '<div class="byline">A股 Alpha 编辑部 · ' + a.date + ' · 阅读约 ' + a.read + '</div>' +
      '<blockquote>' + a.summary + '</blockquote>' + body +
      '<p style="margin-top:24px"><a href="#/analysis">← 返回 A股分析</a></p></div>';
  }

  function quotesView() {
    var rows = stocks.map(function (s) {
      return '<tr><td>' + s.code + '</td><td>' + s.name + '</td><td>' + s.ind + '</td><td class="r">' + s.price.toFixed(2) + '</td><td class="r ' + cl(s.chg) + '">' + pct(s.chg) + '</td><td class="r">' + s.pe.toFixed(1) + 'x</td><td class="r">' + s.roe.toFixed(1) + '%</td></tr>';
    }).join('');
    var cards = indices.map(function (i) {
      return '<div class="stat"><span>' + i.name + '</span><b>' + i.value + '</b><span class="' + cl(i.chg) + '" style="color:inherit;font-size:12px">' + pct(i.chg) + '</span></div>';
    }).join('');
    return '<div class="page"><div class="page-head"><h1>行情数据</h1><span>示例数据 · 非实时行情</span></div>' +
      '<div class="stats" style="margin:0 0 18px">' + cards + '</div>' +
      '<div class="panel"><table class="fin"><tr><th>代码</th><th>名称</th><th>行业</th><th class="r">现价</th><th class="r">涨跌幅</th><th class="r">市盈率</th><th class="r">ROE</th></tr>' + rows + '</table></div></div>';
  }

  function sectorView() {
    var sorted = sectors.slice().sort(function (a, b) { return b.chg - a.chg; });
    var rows = sorted.map(function (s) { return '<tr><td>' + s.name + '</td><td class="r ' + cl(s.chg) + '">' + pct(s.chg) + '</td></tr>'; }).join('');
    return '<div class="page"><div class="page-head"><h1>板块</h1><span>行业涨跌热力 · 示例数据</span></div>' +
      '<div class="panel" style="margin-bottom:18px"><div class="heatgrid">' + heatmap() + '</div></div>' +
      '<div class="panel"><table class="fin"><tr><th>板块</th><th class="r">涨跌幅</th></tr>' + rows + '</table></div></div>';
  }

  function reportView() {
    return listView(null, '财报与深度研究', '财报拆解 + 深度研究').replace('<div class="page-head"><h1>财报与深度研究</h1><span>财报拆解 + 深度研究</span></div>', '<div class="page-head"><h1>财报与深度研究</h1><span>示例研究报告</span></div>');
  }

  function searchView(q) {
    q = decodeURIComponent(q || '').trim();
    if (!q) return '<div class="page"><h1>搜索</h1></div>';
    var hits = articles.filter(function (a) { return (a.title + a.summary + a.cat).indexOf(q) >= 0; });
    var rows = hits.length ? hits.map(function (a) {
      return '<div class="article"><span class="cat">' + a.cat + '</span><h3><a href="#/article/' + a.id + '">' + a.title + '</a></h3><p>' + a.summary + '</p></div>';
    }).join('') : '<p style="color:var(--sub)">没有找到与「' + q + '」相关的文章。</p>';
    return '<div class="page"><div class="page-head"><h1>搜索：' + q + '</h1><span>' + hits.length + ' 条结果</span></div>' + rows + '</div>';
  }

  /* ---------- 自选股 ---------- */
  function getWatch() {
    try { var a = JSON.parse(localStorage.getItem('ashare_watch') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function setWatch(a) { try { localStorage.setItem('ashare_watch', JSON.stringify(a)); } catch (e) {} }

  function watchView() {
    var w = getWatch();
    var options = stocks.map(function (s) { return '<option value="' + s.code + '">' + s.name + ' ' + s.code + '</option>'; }).join('');
    var rows = w.length ? w.map(function (c) {
      var s = stockByCode(c); if (!s) return '';
      return '<tr><td>' + s.code + '</td><td>' + s.name + '</td><td>' + s.ind + '</td><td class="r">' + s.price.toFixed(2) + '</td><td class="r ' + cl(s.chg) + '">' + pct(s.chg) + '</td><td class="r"><button class="btn ghost rm-watch" data-code="' + s.code + '" style="padding:4px 8px;font-size:12px">移除</button></td></tr>';
    }).join('') : '<tr><td colspan="6" style="color:var(--sub)">还没有自选股，从上面选一只加进来。</td></tr>';
    return '<div class="page"><div class="page-head"><h1>自选股</h1><span>保存在你的浏览器本地</span></div>' +
      '<div class="toolbar"><select id="watchSel">' + options + '</select><button class="btn primary" id="watchAdd">加入自选</button></div>' +
      '<div class="panel"><table class="fin"><tr><th>代码</th><th>名称</th><th>行业</th><th class="r">现价</th><th class="r">涨跌幅</th><th></th></tr>' + rows + '</table></div></div>';
  }

  function bindWatch() {
    var add = document.getElementById('watchAdd');
    if (add) add.addEventListener('click', function () {
      var c = document.getElementById('watchSel').value, w = getWatch();
      if (w.indexOf(c) < 0) w.push(c);
      setWatch(w); render();
    });
    Array.prototype.forEach.call(document.querySelectorAll('.rm-watch'), function (b) {
      b.addEventListener('click', function () {
        setWatch(getWatch().filter(function (c) { return c !== b.dataset.code; })); render();
      });
    });
  }

  /* ---------- 选股器 ---------- */
  function screenerView() {
    return '<div class="page"><div class="page-head"><h1>选股器</h1><span>按条件筛选 · 示例数据</span></div>' +
      '<div class="toolbar">' +
        '<label>行业 <select id="scInd"><option value="">全部</option>' + uniq(stocks.map(function (s) { return s.ind; })).map(function (i) { return '<option>' + i + '</option>'; }).join('') + '</select></label>' +
        '<label>市盈率 ≤ <input id="scPe" type="number" value="30" style="width:80px"></label>' +
        '<label>ROE ≥ <input id="scRoe" type="number" value="10" style="width:80px"></label>' +
        '<button class="btn primary" id="scRun">筛选</button>' +
      '</div><div class="panel" id="scResult"></div></div>';
  }
  function uniq(a) { var s = []; a.forEach(function (x) { if (s.indexOf(x) < 0) s.push(x); }); return s; }
  function runScreener() {
    var ind = document.getElementById('scInd').value;
    var pe = parseFloat(document.getElementById('scPe').value || 9999);
    var roe = parseFloat(document.getElementById('scRoe').value || 0);
    var list = stocks.filter(function (s) { return (!ind || s.ind === ind) && s.pe <= pe && s.roe >= roe; });
    var rows = list.map(function (s) {
      return '<tr><td>' + s.code + '</td><td>' + s.name + '</td><td>' + s.ind + '</td><td class="r">' + s.pe.toFixed(1) + 'x</td><td class="r">' + s.roe.toFixed(1) + '%</td><td class="r">' + s.price.toFixed(2) + '</td></tr>';
    }).join('');
    document.getElementById('scResult').innerHTML = '<div style="color:var(--sub);margin-bottom:8px">符合条件：' + list.length + ' 只</div>' +
      '<table class="fin"><tr><th>代码</th><th>名称</th><th>行业</th><th class="r">市盈率</th><th class="r">ROE</th><th class="r">现价</th></tr>' + (rows || '<tr><td colspan="6" style="color:var(--sub)">没有符合条件的股票</td></tr>') + '</table>';
  }

  /* ---------- 策略回测 ---------- */
  var strategies = {
    ma: { name: '20日均线突破', cagr: 12.8, dd: -18.4, win: 54, curve: [100, 104, 109, 106, 113, 118, 115, 121, 125, 122, 130, 134, 132, 140, 145, 143, 151, 156, 158, 165] },
    value: { name: '低估值+高股息', cagr: 9.6, dd: -12.1, win: 61, curve: [100, 101, 103, 102, 105, 106, 108, 108, 110, 111, 113, 114, 116, 117, 119, 120, 122, 123, 125, 127] },
    momentum: { name: '行业动量轮动', cagr: 15.2, dd: -24.7, win: 49, curve: [100, 106, 111, 108, 116, 120, 112, 124, 129, 121, 133, 136, 128, 141, 149, 143, 152, 158, 150, 161] }
  };
  function backtestView() {
    var opts = Object.keys(strategies).map(function (k) { return '<option value="' + k + '">' + strategies[k].name + '</option>'; }).join('');
    return '<div class="page"><div class="page-head"><h1>策略回测</h1><span>示意数据 · 仅供演示</span></div>' +
      '<div class="toolbar"><select id="btSel">' + opts + '</select><button class="btn primary" id="btRun">运行回测</button></div>' +
      '<div id="btOut"></div></div>';
  }
  function runBacktest() {
    var s = strategies[document.getElementById('btSel').value];
    var max = Math.max.apply(null, s.curve);
    var min = Math.min.apply(null, s.curve);
    var bars = s.curve.map(function (v, i) {
      var ht = Math.round(12 + (v - min) / (max - min) * 88);
      return '<i class="' + (i > 17 ? 'hi' : '') + '" style="height:' + ht + '%"></i>';
    }).join('');
    document.getElementById('btOut').innerHTML =
      '<div class="kv"><div class="stat"><span>年化收益</span><b class="u">+' + s.cagr.toFixed(1) + '%</b></div><div class="stat"><span>最大回撤</span><b class="d">' + s.dd.toFixed(1) + '%</b></div><div class="stat"><span>胜率</span><b>' + s.win + '%</b></div></div>' +
      '<div class="panel"><div class="col-head"><b>净值曲线（示例）</b><span>起点 100</span></div><div class="bars">' + bars + '</div></div>';
  }

  /* ---------- 模拟组合 ---------- */
  function getSim() { try { return JSON.parse(localStorage.getItem('ashare_sim') || '{"cash":100000,"pos":{}}'); } catch (e) { return { cash: 100000, pos: {} }; } }
  function setSim(s) { try { localStorage.setItem('ashare_sim', JSON.stringify(s)); } catch (e) {} }
  function simView() {
    var sim = getSim();
    var value = 0; var rows = '';
    Object.keys(sim.pos).forEach(function (c) {
      var s = stockByCode(c); if (!s) return;
      var mv = s.price * sim.pos[c]; value += mv;
      rows += '<tr><td>' + c + '</td><td>' + s.name + '</td><td class="r">' + sim.pos[c] + '</td><td class="r">' + s.price.toFixed(2) + '</td><td class="r">' + num(Math.round(mv)) + '</td></tr>';
    });
    var options = stocks.map(function (s) { return '<option value="' + s.code + '">' + s.name + ' ' + s.code + ' · ¥' + s.price.toFixed(2) + '</option>'; }).join('');
    return '<div class="page"><div class="page-head"><h1>模拟组合</h1><span>起始资金 ¥100,000 · 本地保存</span></div>' +
      '<div class="kv"><div class="stat"><span>可用现金</span><b>¥' + num(Math.round(sim.cash)) + '</b></div><div class="stat"><span>持仓市值</span><b>¥' + num(Math.round(value)) + '</b></div><div class="stat"><span>总资产</span><b>¥' + num(Math.round(sim.cash + value)) + '</b></div></div>' +
      '<div class="toolbar"><select id="simSel">' + options + '</select><input id="simQty" type="number" value="100" min="1" style="width:90px"> 股 <button class="btn primary" id="simBuy">买入</button><button class="btn ghost" id="simReset">重置</button></div>' +
      '<div class="panel"><table class="fin"><tr><th>代码</th><th>名称</th><th class="r">数量</th><th class="r">现价</th><th class="r">市值</th></tr>' + (rows || '<tr><td colspan="5" style="color:var(--sub)">暂无持仓</td></tr>') + '</table></div></div>';
  }
  function bindSim() {
    var b = document.getElementById('simBuy');
    if (b) b.addEventListener('click', function () {
      var code = document.getElementById('simSel').value, qty = parseInt(document.getElementById('simQty').value || '0', 10);
      var s = stockByCode(code); if (!s || qty <= 0) return;
      var cost = s.price * qty, sim = getSim();
      if (cost > sim.cash) { alert('现金不足'); return; }
      sim.cash -= cost; sim.pos[code] = (sim.pos[code] || 0) + qty; setSim(sim); render();
    });
    var r = document.getElementById('simReset');
    if (r) r.addEventListener('click', function () { setSim({ cash: 100000, pos: {} }); render(); });
  }

  /* ---------- 路由 ---------- */
  var routes = {
    home: function () { return { html: homeView() }; },
    analysis: function () { return { html: listView(null, 'A股分析', '每日更新的深度分析与行业观察') }; },
    news: function () {
      var rows = news.map(function (n) { return '<div class="article"><h3>' + n.t + '</h3><span class="meta">' + n.d + '</span></div>'; }).join('');
      return { html: '<div class="page"><div class="page-head"><h1>市场资讯</h1><span>最新 ' + news.length + ' 条</span></div>' + rows + '</div>' };
    },
    quotes: function () { return { html: quotesView() }; },
    sector: function () { return { html: sectorView() }; },
    report: function () { return { html: reportView() }; },
    backtest: function () { return { html: backtestView(), after: function () { document.getElementById('btRun').addEventListener('click', runBacktest); runBacktest(); } }; },
    screener: function () { return { html: screenerView(), after: function () { document.getElementById('scRun').addEventListener('click', runScreener); runScreener(); } }; },
    watch: function () { return { html: watchView(), after: bindWatch }; },
    sim: function () { return { html: simView(), after: bindSim }; }
  };

  function render() {
    var hash = location.hash.replace(/^#\/?/, '');
    var parts = (hash || 'home').split('/');
    var view = parts[0] || 'home';
    var out;
    if (view === 'article') out = { html: articleView(parts[1]) };
    else if (view === 'search') out = { html: searchView(parts[1]) };
    else if (routes[view]) out = routes[view]();
    else out = { html: homeView() };

    $app.innerHTML = out.html;
    if (out.after) out.after();

    var navKey = (view === 'article') ? 'analysis' : view;
    Array.prototype.forEach.call(document.querySelectorAll('.side a[data-view]'), function (a) {
      a.classList.toggle('on', a.dataset.view === navKey);
    });
    window.scrollTo(0, 0);
  }

  document.addEventListener('DOMContentLoaded', function () {
    $app = document.getElementById('app');
    $q = document.getElementById('q');
    $q.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var v = $q.value.trim(); if (v) location.hash = '#/search/' + encodeURIComponent(v); }
    });
    Array.prototype.forEach.call(document.querySelectorAll('.side a[data-view]'), function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault(); location.hash = '#/' + (a.dataset.view === 'home' ? '' : a.dataset.view);
      });
    });
    window.addEventListener('hashchange', render);
    render();
  });
})();
