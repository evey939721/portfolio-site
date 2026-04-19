"use client";

import { createContext, useContext } from "react";

export type Lang = "en" | "zh";

export interface LangContextValue {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
}

const en: Record<string, string> = {
  // Header
  "nav.work": "WORK",
  "nav.about": "ABOUT",
  "nav.back": "BACK",
  "nav.portfolio": "PORTFOLIO",
  // Home - Education
  "home.edu.school": "Central Academy of Fine Arts",
  "home.edu.graduated": "Graduated from CAFA in 2014",
  "home.edu.major": "Animation major",
  "home.edu.experience": "10 years of UI/UX design experience",
  "home.edu.beijing": "3/10  --  B2B product in Beijing",
  "home.edu.shanghai": "7/10  --  Blockchain / Web3 in Shanghai",
  // Home - Tools
  "home.tools.ai": "AI Tools",
  "home.tools.design": "Design Tools",
  "home.tools.ai.list": "Claude code+ Figma / Nanobanana / Midjourney / Gemini",
  "home.tools.design.list": "Adobe PS, AI, XD / Aseprite / Procreate",
  // Contact
  "contact.title": "Contact",
  "contact.copied": "Copied!",
  // Theme
  "theme.light": "Light mode",
  "theme.dark": "Dark mode",
  // Timeline
  "timeline.aiwork": "AI work",
  "timeline.update": "Update Later",
  // About
  "about.title.line1.pre": "I am a ",
  "about.title.line1.mid1": ", ",
  "about.title.word.designer": "DESIGNER",
  "about.title.word.diver": "DIVER",
  "about.title.word.photographer": "PHOTOGRAPHER",
  "about.title.line2": "who believes in magic and stays curious forever.",
  "about.bio.1": "Outside of work, I enjoy quiet moments spent learning and exploring the future of art, products, and human-computer interaction. Right now, I\u2019m focused on understanding what AI means for UX design, and on leveraging AI to streamline workflows and boost efficiency.",
  "about.bio.2": "Beyond UX design and visual arts, I have a deep curiosity about life and the world:",
  "about.bio.list.1": "Reading & films",
  "about.bio.list.2": "Freediving in the Indo-Pacific, chasing whales and dolphins",
  "about.bio.list.3": "City walks in search of good food",
  "about.bio.list.4": "Fitness, long-distance running & Pilates",
  "about.bio.list.5": "Sketching, oil painting & photography",
  "about.bio.3": "If you\u2019d like to connect or collaborate, feel free to reach out via WeChat, email, or phone\u2014I look forward to meeting you",
};
const zh: Record<string, string> = {
  // Header
  "nav.work": "作品",
  "nav.about": "关于",
  "nav.back": "返回",
  "nav.portfolio": "关关的作品集",
  // Home - Education
  "home.edu.school": "中央美术学院",
  "home.edu.graduated": "2014 年毕业于央美",
  "home.edu.major": "动画专业",
  "home.edu.experience": "10 年 UI/UX 设计经验",
  "home.edu.beijing": "3/10  --  北京 · B2B 产品设计",
  "home.edu.shanghai": "7/10  --  上海 · 区块链 / Web3",
  // Home - Tools
  "home.tools.ai": "AI 工具",
  "home.tools.design": "设计工具",
  "home.tools.ai.list": "Claude code+ Figma / Nanobanana / Midjourney / Gemini",
  "home.tools.design.list": "Adobe PS, AI, XD / Aseprite / Procreate",
  // Contact
  "contact.title": "联系方式",
  "contact.copied": "已复制!",
  // Theme
  "theme.light": "浅色模式",
  "theme.dark": "深色模式",
  // Timeline
  "timeline.aiwork": "AI 作品",
  "timeline.update": "稍后更新",
  // About
  "about.title.line1.pre": "我是一名",
  "about.title.line1.mid1": "、",
  "about.title.word.designer": "设计师",
  "about.title.word.diver": "潜水员",
  "about.title.word.photographer": "摄影师",
  "about.title.line2": "相信魔法，永远保持好奇。",
  "about.bio.1": "工作以外的时间，我喜欢在安静的时光中继续学习，探索艺术、产品与人机交互的未来。而现在我经常在思考AI对用户体验设计的意义，探寻如何用越来越多的AI工具优化工作流、提升设计效率，实现一些之前甚至无法想象的艺术效果。",
  "about.bio.2": "而除了UI/UX与视觉艺术，我对生活与工作以外的世界也充满探索的欲望，比如",
  "about.bio.list.1": "阅读&电影",
  "about.bio.list.2": "自由潜水，追鲸",
  "about.bio.list.3": "漫无目的闲逛寻找街头巷尾的惊喜",
  "about.bio.list.4": "健身、长跑与普拉提",
  "about.bio.list.5": "动画、绘画与摄影",
  "about.bio.3": "欢迎通过微信、邮件或电话与我联系，期待合作！",
};

const translations: Record<Lang, Record<string, string>> = { en, zh };

export const LangContext = createContext<LangContextValue>({
  lang: "en",
  toggleLang: () => {},
  t: (key: string) => key,
});

export function useLang() {
  return useContext(LangContext);
}

export function createT(lang: Lang) {
  return (key: string) => translations[lang]?.[key] ?? translations.en[key] ?? key;
}
