// 摄影场景图的规范化提示词模板
// 每个模板包含结构化字段，选中后自动填充表单，再拼接成最终 prompt
export const sceneTemplates = [
  {
    id: 'outdoor-natural',
    name: '户外自然光',
    cover: 'linear-gradient(135deg, #a8e063, #56ab2f)',
    fields: {
      subject: '产品主体置于天然木质桌面',
      scene: '户外庭院，绿植与暖阳背景虚化',
      light: '清晨自然侧光，柔和阴影',
      lens: '50mm 定焦，浅景深 f/2.0',
      style: '清新自然、生活化、高级质感',
    },
  },
  {
    id: 'studio-solid',
    name: '棚拍纯色背景',
    cover: 'linear-gradient(135deg, #667eea, #764ba2)',
    fields: {
      subject: '产品居中悬浮展示',
      scene: '纯色无缝背景，简洁干净',
      light: '专业柔光箱三点布光，均匀照明',
      lens: '85mm 微距，f/8 全清晰',
      style: '商业棚拍、电商标准、干净利落',
    },
  },
  {
    id: 'lifestyle-scene',
    name: '生活方式场景',
    cover: 'linear-gradient(135deg, #f7971e, #ffd200)',
    fields: {
      subject: '产品融入真实使用情境',
      scene: '现代家居客厅，温馨氛围陈设',
      light: '室内暖色灯光搭配窗边自然光',
      lens: '35mm 广角，环境叙事感',
      style: '温馨、真实、有故事感的氛围',
    },
  },
  {
    id: 'dark-premium',
    name: '暗调高奢',
    cover: 'linear-gradient(135deg, #232526, #414345)',
    fields: {
      subject: '产品作为唯一视觉焦点',
      scene: '深色大理石台面，黑色渐变背景',
      light: '低调戏剧性硬光，强烈明暗对比',
      lens: '100mm 微距，极浅景深',
      style: '高端、奢华、神秘、质感强烈',
    },
  },
]

// 结构化字段的中文标签
export const fieldLabels = {
  subject: '主体',
  scene: '场景',
  light: '光线',
  lens: '镜头',
  style: '风格',
}

// 把结构化字段拼接为最终提示词
export function buildPrompt(fields) {
  return Object.keys(fieldLabels)
    .map((key) => fields[key]?.trim())
    .filter(Boolean)
    .join('，')
}
