import { useState } from 'react';
import { CATEGORIES } from '@/types/finance';
import { Transaction } from '@/types/finance';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus } from 'lucide-react';

interface NewTransactionDialogProps {
  onAdd: (t: Omit<Transaction, 'id'>) => void;
}

export function NewTransactionDialog({ onAdd }: NewTransactionDialogProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ type: '' as 'receita' | 'despesa' | '', description: '', amount: '', category: '', date: '' });

  const handleSubmit = () => {
    if (!form.type || !form.description || !form.amount || !form.category || !form.date) return;
    onAdd({
      type: form.type as 'receita' | 'despesa',
      description: form.description,
      amount: parseFloat(form.amount),
      category: form.category,
      date: form.date,
    });
    setForm({ type: '', description: '', amount: '', category: '', date: '' });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 glow-green animate-pulse-glow">
          <Plus className="w-4 h-4" /> Nova Movimentação
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-popover border-border">
        <DialogHeader><DialogTitle>Nova Movimentação</DialogTitle></DialogHeader>
        <div className="space-y-3 mt-2">
          <div><Label>Tipo</Label>
            <Select value={form.type} onValueChange={v => setForm(p => ({ ...p, type: v as 'receita' | 'despesa' }))}>
              <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="receita">Receita</SelectItem>
                <SelectItem value="despesa">Despesa</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div><Label>Descrição</Label><Input value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} /></div>
          <div><Label>Valor (R$)</Label><Input type="number" value={form.amount} onChange={e => setForm(p => ({ ...p, amount: e.target.value }))} /></div>
          <div><Label>Categoria</Label>
            <Select value={form.category} onValueChange={v => setForm(p => ({ ...p, category: v }))}>
              <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
              <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div><Label>Data</Label><Input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} /></div>
          <Button onClick={handleSubmit} className="w-full">Salvar</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
