import { useState } from 'react';
import { Investment } from '@/types/finance';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface InvestmentsSectionProps {
  investimentos: Investment[];
  totalInvestido: number;
  totalRetorno: number;
  onAdd: (i: Omit<Investment, 'id'>) => void;
  onDelete: (id: string) => void;
}

function formatCurrency(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function InvestmentsSection({ investimentos, totalInvestido, totalRetorno, onAdd, onDelete }: InvestmentsSectionProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ description: '', amountInvested: '', returnObtained: '', date: '' });
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!form.description || !form.amountInvested || !form.date) return;
    onAdd({
      description: form.description,
      amountInvested: parseFloat(form.amountInvested),
      returnObtained: parseFloat(form.returnObtained || '0'),
      date: form.date,
    });
    setForm({ description: '', amountInvested: '', returnObtained: '', date: '' });
    setOpen(false);
  };

  const saldo = totalRetorno - totalInvestido;

  return (
    <div className="bg-card rounded-lg p-5 gradient-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Investimentos</h3>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1">
              <Plus className="w-4 h-4" /> Adicionar
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-popover border-border">
            <DialogHeader>
              <DialogTitle>Novo Investimento</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 mt-2">
              <div><Label>Descrição</Label><Input value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} /></div>
              <div><Label>Valor Investido (R$)</Label><Input type="number" value={form.amountInvested} onChange={e => setForm(p => ({ ...p, amountInvested: e.target.value }))} /></div>
              <div><Label>Retorno Obtido (R$)</Label><Input type="number" value={form.returnObtained} onChange={e => setForm(p => ({ ...p, returnObtained: e.target.value }))} /></div>
              <div><Label>Data</Label><Input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} /></div>
              <Button onClick={handleSubmit} className="w-full">Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-secondary/50 rounded-md p-3 text-center">
          <p className="text-xs text-muted-foreground mb-1">Investido</p>
          <p className="text-sm font-bold font-mono text-chart-investment">{formatCurrency(totalInvestido)}</p>
        </div>
        <div className="bg-secondary/50 rounded-md p-3 text-center">
          <p className="text-xs text-muted-foreground mb-1">Retorno</p>
          <p className="text-sm font-bold font-mono text-primary">{formatCurrency(totalRetorno)}</p>
        </div>
        <div className="bg-secondary/50 rounded-md p-3 text-center">
          <p className="text-xs text-muted-foreground mb-1">Saldo</p>
          <p className={`text-sm font-bold font-mono ${saldo >= 0 ? 'text-primary' : 'text-destructive'}`}>{formatCurrency(saldo)}</p>
        </div>
      </div>

      {investimentos.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-4">Nenhum investimento registrado</p>
      ) : (
        <div className="space-y-2 max-h-[200px] overflow-y-auto">
          {investimentos.map(inv => (
            <div key={inv.id} className="flex items-center justify-between bg-secondary/30 rounded-md px-3 py-2 text-sm">
              <div>
                <span className="text-foreground">{inv.description}</span>
                <span className="text-muted-foreground ml-2">{new Date(inv.date).toLocaleDateString('pt-BR')}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-chart-investment">{formatCurrency(inv.amountInvested)}</span>
                {confirmDelete === inv.id ? (
                  <div className="flex gap-1">
                    <Button size="sm" variant="destructive" onClick={() => { onDelete(inv.id); setConfirmDelete(null); }} className="h-6 px-2 text-xs">Sim</Button>
                    <Button size="sm" variant="secondary" onClick={() => setConfirmDelete(null)} className="h-6 px-2 text-xs">Não</Button>
                  </div>
                ) : (
                  <button onClick={() => setConfirmDelete(inv.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
