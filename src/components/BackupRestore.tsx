import { useRef, useState } from 'react';
import { Download, Upload, Trash2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface BackupRestoreProps {
  onExport: () => void;
  onImport: (file: File) => void;
  onClearAll: () => void;
}

export function BackupRestore({ onExport, onImport, onClearAll }: BackupRestoreProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [clearStep, setClearStep] = useState(0);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onImport(file);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="secondary" size="sm" onClick={onExport} className="gap-2 text-xs">
        <Download className="w-3.5 h-3.5" /> 📦 Fazer Backup
      </Button>
      <Button variant="secondary" size="sm" onClick={() => fileRef.current?.click()} className="gap-2 text-xs">
        <Upload className="w-3.5 h-3.5" /> 📂 Restaurar Backup
      </Button>
      <input ref={fileRef} type="file" accept=".json" onChange={handleFile} className="hidden" />

      {clearStep === 0 && (
        <Button variant="secondary" size="sm" onClick={() => setClearStep(1)} className="gap-2 text-xs text-destructive hover:text-destructive">
          <Trash2 className="w-3.5 h-3.5" /> Limpar Tudo
        </Button>
      )}

      <Dialog open={clearStep > 0} onOpenChange={(o) => !o && setClearStep(0)}>
        <DialogContent className="bg-popover border-border max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              {clearStep === 1 ? 'Tem certeza?' : 'Confirmação final'}
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            {clearStep === 1
              ? 'Isso apagará TODOS os dados salvos. Esta ação não pode ser desfeita.'
              : 'Esta é a última confirmação. Todos os dados serão permanentemente removidos.'}
          </p>
          <div className="flex gap-2 mt-2">
            <Button variant="secondary" onClick={() => setClearStep(0)} className="flex-1">Cancelar</Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (clearStep === 1) setClearStep(2);
                else { onClearAll(); setClearStep(0); }
              }}
              className="flex-1"
            >
              {clearStep === 1 ? 'Sim, continuar' : 'Apagar tudo'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
