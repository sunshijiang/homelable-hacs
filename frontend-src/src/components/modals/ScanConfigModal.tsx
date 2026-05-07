import { useState, useEffect } from 'react'
import { Settings } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { scanApi } from '@/api/client'
import { toast } from 'sonner'

interface ScanConfigModalProps {
  open: boolean
  onClose: () => void
  onScanNow: () => void
}

export function ScanConfigModal({ open, onClose, onScanNow }: ScanConfigModalProps) {
  const [ranges, setRanges] = useState<string[]>([])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!open) return
    scanApi.getConfig()
      .then((res) => setRanges(res.data.ranges))
      .catch(() => setRanges([]))
  }, [open])

  const handleScanNow = async () => {
    if (ranges.length === 0) {
      toast.error('未配置 IP 范围——请在集成选项中设置')
      return
    }
    setSaving(true)
    try {
      const res = await scanApi.trigger()
      if (res.data?.status === 'already_running') {
        toast.message('已有扫描正在运行')
      } else {
        toast.success('扫描已启动——可在历史中跟踪进度')
      }
      onScanNow()
      onClose()
    } catch {
      toast.error('启动扫描失败')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="bg-[#161b22] border-border max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">扫描配置</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">IP 范围（CIDR）</Label>
            {ranges.length === 0 ? (
              <p className="text-sm text-muted-foreground italic">
                未配置范围。
              </p>
            ) : (
              ranges.map((r, i) => (
                <Input
                  key={i}
                  value={r}
                  readOnly
                  disabled
                  className="font-mono text-sm bg-[#0d1117] border-border"
                />
              ))
            )}
          </div>

          <p className="text-xs text-muted-foreground flex items-start gap-1.5">
            <Settings size={11} className="mt-0.5 shrink-0" />
            <span>
              范围请在 <strong>设置 → 设备与服务 → Homelable → 配置</strong>。
              状态检查间隔也在那里配置。
            </span>
          </p>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="ghost" onClick={onClose}>取消</Button>
          <Button
            onClick={handleScanNow}
            disabled={saving || ranges.length === 0}
            style={{ background: '#00d4ff', color: '#0d1117' }}
          >
            立即扫描
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
