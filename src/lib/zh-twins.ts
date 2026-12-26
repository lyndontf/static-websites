import type { Metadata } from 'next';

// Centre pages that have a hardcoded Chinese twin at /zh/<slug> (the folders under src/app/sites/[site]/zh).
// The sitemap uses this to list both URLs and link them with hreflang. scripts/check-zh-twins.mjs (run by
// `prebuild`) fails the build if this list and the folders disagree.
export const ZH_TWIN_SLUGS = [
  'blog',
  'booking',
  'cost-calculator',
  'dementia-care-in-johor-bahru',
  'dementia-care-in-kajang',
  'dementia-care-in-klang',
  'dementia-care-in-petaling-jaya',
  'dementia-care-in-puchong',
  'elderly-care-in-bangsar',
  'elderly-care-in-bukit-jalil',
  'elderly-care-in-cheras',
  'elderly-care-in-damansara',
  'elderly-care-in-johor',
  'elderly-care-in-selangor',
  'elderly-care-in-shah-alam',
  'elderly-care-in-subang-jaya',
  'old-folks-home-in-johor-bahru',
  'old-folks-home-in-kajang',
  'old-folks-home-in-klang',
  'old-folks-home-in-petaling-jaya',
  'old-folks-home-in-puchong',
  'our-locations',
  'our-services',
  'stroke-rehabilitation-in-johor-bahru',
  'stroke-rehabilitation-in-kajang',
  'stroke-rehabilitation-in-klang',
  'stroke-rehabilitation-in-petaling-jaya',
  'stroke-rehabilitation-in-puchong',
] as const;

export type ZhTwinSlug = (typeof ZH_TWIN_SLUGS)[number];

// The Chinese search title and meta description of each twin (the hand-built pages' counterpart of cms_pages.meta_title_zh /
// meta_description_zh). Search-led Malaysian Chinese, written 5 Dec 2026 on Lyndon's decision ("Write and publish them") and
// checked against the marketing compliance rules; the full list with the old values is
// docs/marketing/zh-search-titles-2026-12-05.md in lyndontf/lcs.
// The title is shown as "<title> | Genesis Life Care" (the site's title template). A twin with no entry here keeps the
// title and description written in its own page.tsx.
export const ZH_TWIN_META: Partial<Record<ZhTwinSlug, { title: string; description: string }>> = {
  'blog': {
    title: '长者护理部落格：失智症、康复与家庭照护',
    description: 'Genesis Life Care 部落格：关于马来西亚长者护理、失智症、康复与家庭照护的文章和实用指南，以及我们各护理中心的新闻与最新消息。',
  },
  'booking': {
    title: '预约参观老人院与护理中心',
    description: '预约参观 Genesis Life Care 在巴生、八打灵再也、加影、蒲种及新山的老人院与护理中心，自选日期和时间，不设任何义务。',
  },
  'cost-calculator': {
    title: '安老院费用计算器：估算老人院每月收费',
    description: '即时估算 Genesis Life Care 安老院的每月费用：选择护理中心、房型、护理等级和服务，即可看到各项收费、服务税（SST）和合计金额。',
  },
  'dementia-care-in-johor-bahru': {
    title: '新山失智症护理：老人痴呆症照护中心',
    description: 'Genesis Life Care 新山中心的失智症与记忆护理：心理学家主导的照护计划、24/7护理监督，以及安全、有规律的环境，服务新山、士古来及周边家庭。',
  },
  'dementia-care-in-kajang': {
    title: '加影失智症护理：老人痴呆与记忆护理',
    description: 'Genesis Life Care 加影中心为失智症长者提供记忆护理：心理学家主导的照护计划、24/7护理监督和安全、有规律的环境，服务加影、万宜、士毛月家庭。',
  },
  'dementia-care-in-klang': {
    title: '巴生失智症护理：老人痴呆症长期照护',
    description: 'Genesis Life Care 巴生中心是我们2018年成立的首间中心，为失智症长者提供记忆护理：心理学家主导的照护计划、24/7护理监督及安全的环境。',
  },
  'dementia-care-in-petaling-jaya': {
    title: '八打灵再也（PJ）失智症与记忆护理',
    description: 'Genesis Life Care 八打灵再也（PJ）中心的失智症与记忆护理：心理学家主导的照护计划、24/7护理监督，以及为失智长者设计的安全、有规律的居住环境。',
  },
  'dementia-care-in-puchong': {
    title: '蒲种失智症护理：失智长者住宿照护',
    description: 'Genesis Life Care 蒲种中心是现代化设施，为失智症长者提供记忆护理：心理学家主导的照护计划和24/7护理监督，服务蒲种、梳邦再也、USJ一带家庭。',
  },
  'elderly-care-in-bangsar': {
    title: '孟沙附近老人院：八打灵再也长者护理',
    description: '为孟沙家庭提供长者护理：离孟沙最近的是我们位于八打灵再也 PJS 1 的 Genesis Life Care 中心，提供长期住宿护理、每周医生到访及失智症照护。',
  },
  'elderly-care-in-bukit-jalil': {
    title: '武吉加里尔附近老人院：蒲种护理中心',
    description: '为武吉加里尔家庭提供长者护理：离武吉加里尔最近的是我们的 Genesis Life Care 蒲种中心，提供长期住宿护理、每周医生到访及失智症照护。',
  },
  'elderly-care-in-cheras': {
    title: '蕉赖附近老人院：加影长者护理中心',
    description: '为蕉赖家庭提供长者护理：离蕉赖最近的是我们的 Genesis Life Care 加影中心，提供长期住宿护理、每周医生到访及失智症照护，服务蕉赖一带的家庭。',
  },
  'elderly-care-in-damansara': {
    title: '白沙罗附近安老院：八打灵再也护理中心',
    description: '为白沙罗家庭提供长者护理：离白沙罗最近的是我们的八打灵再也中心（PJS 1），提供长期住宿护理、每周医生到访和失智症照护等乐龄护理服务。',
  },
  'elderly-care-in-johor': {
    title: '柔佛老人院与长者护理：新山护理中心',
    description: '在柔佛寻找老人院？Genesis Life Care 新山中心为柔佛各地家庭提供长者护理，包括24小时护理服务、每周医生到访、长期住宿护理和失智症照护。',
  },
  'elderly-care-in-selangor': {
    title: '雪兰莪老人院：巴生谷4间长者护理中心',
    description: 'Genesis Life Care 在雪兰莪巴生谷设有4间护理中心，分别位于八打灵再也、巴生、加影和蒲种，每间都提供24/7护理、每周医生到访、失智症照护和康复服务。',
  },
  'elderly-care-in-shah-alam': {
    title: '莎阿南附近老人院：巴生长者护理中心',
    description: '为莎阿南家庭提供长者护理：离莎阿南最近的是我们位于巴生 Jalan Istana 的 Genesis Life Care 中心，提供长期住宿护理、每周医生到访及失智症照护。',
  },
  'elderly-care-in-subang-jaya': {
    title: '梳邦再也附近老人院：蒲种与八打灵中心',
    description: '为梳邦再也家庭提供长者护理：我们在附近设有两间中心，蒲种和八打灵再也（PJS 1），提供长期住宿护理、每周医生到访与失智症照护等乐龄护理服务。',
  },
  'old-folks-home-in-johor-bahru': {
    title: '新山老人院：安老院与长者住宿护理',
    description: 'Genesis Life Care 新山老人院是我们在巴生谷以外的第一间中心，提供温暖、家庭般的居住环境、失智症照护、每周医生到访和全天候护理团队，服务新山家庭。',
  },
  'old-folks-home-in-kajang': {
    title: '加影老人院：24小时护理的安老院',
    description: 'Genesis Life Care 加影老人院提供24/7护理、每周医生到访、中心内部厨房、失智症照护和康复设施，环境温暖、家庭友好，服务加影及南巴生谷一带。',
  },
  'old-folks-home-in-klang': {
    title: '巴生老人院：2018年成立的长者护理中心',
    description: 'Genesis Life Care 巴生老人院是我们2018年成立的首间中心，提供24/7护理、每周医生到访、失智症照护、康复服务及营养膳食，环境温暖、像家一样。',
  },
  'old-folks-home-in-petaling-jaya': {
    title: '八打灵再也老人院：设记忆护理部门',
    description: 'Genesis Life Care 八打灵再也（PJ）老人院设有专门的记忆护理部门、康复设施、全天候护理团队及每周医生到访，为长者提供温暖、家庭般的居住环境。',
  },
  'old-folks-home-in-puchong': {
    title: '蒲种老人院：现代化安老院与长者护理',
    description: 'Genesis Life Care 蒲种老人院是现代化、专门建造的设施，提供全天候护理、每周医生到访、营养膳食、康复服务和日常活动，服务蒲种一带家庭。',
  },
  'our-locations': {
    title: '老人院地点：巴生、八打灵、加影、蒲种、新山',
    description: '寻找离您最近的 Genesis Life Care 护理院：5间中心分布于八打灵再也、巴生、加影、蒲种（雪兰莪）及新山（柔佛），每间都提供24小时护理和每周医生到访。',
  },
  'our-services': {
    title: '长者护理服务：住宿护理、失智症照护、康复',
    description: '马来西亚5间中心提供的长者护理服务：24/7护理、失智症与记忆护理、中风康复、缓和医疗、手术后康复、喘息护理及长者日间护理。已在JKM注册。',
  },
  'stroke-rehabilitation-in-johor-bahru': {
    title: '新山中风康复：物理、职业与言语治疗',
    description: 'Genesis Life Care 新山中心的中风康复服务：物理治疗、职业治疗和言语治疗，配合个人化康复计划及24小时护理，服务新山、士古来、依斯干达公主城。',
  },
  'stroke-rehabilitation-in-kajang': {
    title: '加影中风康复：中风复健与物理治疗',
    description: 'Genesis Life Care 加影中心的中风复健：由多学科团队提供物理治疗、职业治疗和言语治疗，配合个人化康复计划及24小时护理，服务加影、万宜、士毛月。',
  },
  'stroke-rehabilitation-in-klang': {
    title: '巴生中风康复：住宿式中风复健护理',
    description: 'Genesis Life Care 巴生中心是我们的首间中心，提供中风康复：物理治疗、职业治疗、言语治疗，以及个人化康复计划和24小时护理支持，服务巴生一带。',
  },
  'stroke-rehabilitation-in-petaling-jaya': {
    title: '八打灵再也（PJ）中风康复与物理治疗',
    description: 'Genesis Life Care 八打灵再也中心（PJS 1）的中风康复：物理治疗、职业治疗和言语治疗，配合个人化康复计划、全天候护理支持及专属康复部门。',
  },
  'stroke-rehabilitation-in-puchong': {
    title: '蒲种中风康复：中风复健与住宿护理',
    description: 'Genesis Life Care 蒲种中心是现代化设施，提供中风复健服务：物理治疗、职业治疗和言语治疗，配合个人化康复计划及24小时护理，服务蒲种、梳邦再也。',
  },
};

/**
 * A twin page's metadata with its ZH_TWIN_META title and description (also as the social-card title and description), or
 * the metadata unchanged when the twin has no entry.
 */
export function withZhTwinMeta(slug: ZhTwinSlug, metadata: Metadata): Metadata {
  const meta = ZH_TWIN_META[slug];
  if (!meta) return metadata;
  const socialTitle = `${meta.title} | Genesis Life Care`;
  return {
    ...metadata,
    title: meta.title,
    description: meta.description,
    ...(metadata.openGraph ? { openGraph: { ...metadata.openGraph, title: socialTitle, description: meta.description } } : {}),
    ...(metadata.twitter ? { twitter: { ...metadata.twitter, title: socialTitle, description: meta.description } } : {}),
  };
}
