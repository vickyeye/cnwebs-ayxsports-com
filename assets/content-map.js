// Content map for website sections and search functionality
const siteConfig = {
  baseUrl: "https://cnwebs-ayxsports.com",
  defaultLang: "zh-CN",
  version: "1.0.0"
};

const contentSections = [
  {
    id: "home",
    title: "首页",
    keywords: ["爱游戏", "体育", "赛事"],
    url: "/",
    active: true
  },
  {
    id: "sports",
    title: "体育竞技",
    keywords: ["爱游戏", "足球", "篮球", "网球"],
    url: "/sports",
    active: true
  },
  {
    id: "esports",
    title: "电子竞技",
    keywords: ["爱游戏", "LOL", "DOTA2", "CS:GO"],
    url: "/esports",
    active: true
  },
  {
    id: "live",
    title: "直播",
    keywords: ["爱游戏", "直播", "赛事直播"],
    url: "/live",
    active: true
  },
  {
    id: "results",
    title: "比赛结果",
    keywords: ["爱游戏", "比分", "赛果"],
    url: "/results",
    active: false
  },
  {
    id: "news",
    title: "新闻资讯",
    keywords: ["爱游戏", "体育新闻", "赛事报道"],
    url: "/news",
    active: true
  }
];

const tagCloud = [
  { tag: "爱游戏", count: 42, category: "brand" },
  { tag: "足球", count: 28, category: "sport" },
  { tag: "篮球", count: 19, category: "sport" },
  { tag: "电子竞技", count: 31, category: "esport" },
  { tag: "直播", count: 15, category: "feature" },
  { tag: "比分", count: 12, category: "data" }
];

function filterSectionsByKeyword(keyword) {
  if (!keyword || typeof keyword !== "string") {
    return [];
  }
  const lowerKeyword = keyword.toLowerCase();
  return contentSections.filter(section => {
    const matchTitle = section.title.toLowerCase().includes(lowerKeyword);
    const matchKeywords = section.keywords.some(k => k.toLowerCase().includes(lowerKeyword));
    return matchTitle || matchKeywords;
  });
}

function getActiveSections() {
  return contentSections.filter(s => s.active);
}

function getRelatedSections(tag) {
  const normalizedTag = tag.toLowerCase();
  const matched = contentSections.filter(s =>
    s.keywords.some(k => k.toLowerCase() === normalizedTag)
  );
  return matched.length > 0 ? matched : [];
}

function buildSiteMap() {
  const active = getActiveSections();
  return active.map(s => ({
    name: s.title,
    path: siteConfig.baseUrl + s.url,
    tags: s.keywords
  }));
}

function suggestTags(input) {
  const lower = input.toLowerCase();
  return tagCloud
    .filter(t => t.tag.toLowerCase().includes(lower))
    .map(t => t.tag);
}

// Example usage (uncomment to test)
// console.log(filterSectionsByKeyword("爱游戏"));
// console.log(buildSiteMap());
// console.log(suggestTags("电"));

export {
  siteConfig,
  contentSections,
  tagCloud,
  filterSectionsByKeyword,
  getActiveSections,
  getRelatedSections,
  buildSiteMap,
  suggestTags
};