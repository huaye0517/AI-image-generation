// 尺寸预设（像素）。固定分辨率为 72 像素/英寸
export const RESOLUTION = 72 // 单位：像素/英寸（PPI）

export const sizePresets = [
  { id: '800x800', label: '800 × 800', width: 800, height: 800, ratio: '1:1', desc: '正方形主图' },
  { id: '950x1200', label: '950 × 1200', width: 950, height: 1200, ratio: '19:24', desc: '竖版长图' },
  { id: '750x1000', label: '750 × 1000', width: 750, height: 1000, ratio: '3:4', desc: '详情页竖图' },
]

// 可选生成数量
export const countOptions = [1, 2, 3, 4]
