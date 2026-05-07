import { toPng } from 'html-to-image'

export type ExportQuality = 'standard' | 'high' | 'ultra'

export const EXPORT_QUALITY_OPTIONS: { value: ExportQuality; label: string; pixelRatio: number; hint: string }[] = [
  { value: 'standard', label: '标准', pixelRatio: 1, hint: '1× — 小文件' },
  { value: 'high',     label: '高',     pixelRatio: 2, hint: '2× — 推荐' },
  { value: 'ultra',    label: '超高',    pixelRatio: 4, hint: '4× — 打印质量，文件较大' },
]

export async function exportToPng(element: HTMLElement, quality: ExportQuality = 'high'): Promise<void> {
  const option = EXPORT_QUALITY_OPTIONS.find((o) => o.value === quality) ?? EXPORT_QUALITY_OPTIONS[1]
  const dataUrl = await toPng(element, {
    backgroundColor: '#0d1117',
    pixelRatio: option.pixelRatio,
    style: {
      '--xy-controls-display': 'none',
    } as Partial<CSSStyleDeclaration>,
  })

  const link = document.createElement('a')
  link.download = 'homelable-canvas.png'
  link.href = dataUrl
  link.click()
}
