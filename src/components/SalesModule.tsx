import { useState } from 'react';
import { Sale, PAYMENT_METHODS } from '@/types/finance';
import { Plus, Trash2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface SalesModuleProps {
  vendas: Sale[];
  onAdd: (s: Omit<Sale, 'id'>) => void;
  onDelete: (id: string) => void;
}

function formatCurrency(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function SalesModule({ vendas, onAdd, onDelete }: SalesModuleProps) {
  const [open, setOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [form, setForm] = useState({
    productName: '', saleValue: '', productCost: '', date: '', paymentMethod: '', status: '' as 'pago' | 'pendente' | '',
  });

  const handleSubmit = () => {
    if (!form.productName || !form.saleValue || !form.productCost || !form.date || !form.paymentMethod || !form.status) return;
    onAdd({
      productName: form.productName,
      saleValue: parseFloat(form.saleValue),
      productCost: parseFloat(form.productCost),
      date: form.date,
      paymentMethod: form.paymentMethod,
      status: form.status as 'pago' | 'pendente',
    });
    setForm({ productName: '', saleValue: '', productCost: '', date: '', paymentMethod: '', status: '' });
    setOpen(false);
  };

  const totalLucro = vendas.reduce((s, v) => s + (v.saleValue - v.productCost), 0);
  const totalVendas = vendas.reduce((s, v) => s + v.saleValue, 0);
  const margemMedia = totalVendas > 0 ? (totalLucro / totalVendas) * 100 : 0;

  return (
    <div className="bg-card rounded-lg p-5 gradient-border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Vendas Online</h3>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1"><Plus className="w-4 h-4" /> Nova Venda</Button>
          </DialogTrigger>
          <DialogContent className="bg-popover border-border">
            <DialogHeader><DialogTitle>Nova Venda</DialogTitle></DialogHeader>
            <div className="space-y-3 mt-2">
              <div><Label>Produto</Label><Input value={form.productName} onChange={e => setForm(p => ({ ...p, productName: e.target.value }))} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Valor Venda (R$)</Label><Input type="number" value={form.saleValue} onChange={e => setForm(p => ({ ...p, saleValue: e.target.value }))} /></div>
                <div><Label>Custo (R$)</Label><Input type="number" value={form.productCost} onChange={e => setForm(p => ({ ...p, productCost: e.target.value }))} /></div>
              </div>
              <div><Label>Data</Label><Input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} /></div>
              <div><Label>Pagamento</Label>
                <Select value={form.paymentMethod} onValueChange={v => setForm(p => ({ ...p, paymentMethod: v }))}>
                  <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>{PAYMENT_METHODS.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label>Status</Label>
                <Select value={form.status} onValueChange={v => setForm(p => ({ ...p, status: v as 'pago' | 'pendente' }))}>
                  <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pago">Pago</SelectItem>
                    <SelectItem value="pendente">Pendente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleSubmit} className="w-full">Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-secondary/50 rounded-md p-3 text-center">
          <p className="text-xs text-muted-foreground mb-1">Total Vendas</p>
          <p className="text-sm font-bold font-mono text-primary">{formatCurrency(totalVendas)}</p>
        </div>
        <div className="bg-secondary/50 rounded-md p-3 text-center">
          <p className="text-xs text-muted-foreground mb-1">Lucro Total</p>
          <p className={`text-sm font-bold font-mono ${totalLucro >= 0 ? 'text-primary' : 'text-destructive'}`}>{formatCurrency(totalLucro)}</p>
        </div>
        <div className="bg-secondary/50 rounded-md p-3 text-center">
          <p className="text-xs text-muted-foreground mb-1">Margem</p>
          <p className="text-sm font-bold font-mono text-warning">{margemMedia.toFixed(1)}%</p>
        </div>
      </div>

      {vendas.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-4">Nenhuma venda registrada</p>
      ) : (
        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {vendas.map(v => {
            const lucro = v.saleValue - v.productCost;
            return (
              <div key={v.id} className="flex items-center justify-between bg-secondary/30 rounded-md px-3 py-2 text-sm">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-foreground font-medium">{v.productName}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${v.status === 'pago' ? 'bg-primary/20 text-primary' : 'bg-warning/20 text-warning'}`}>
                      {v.status === 'pago' ? 'Pago' : 'Pendente'}
                    </span>
                  </div>
                  <span className="text-muted-foreground text-xs">{v.paymentMethod} · {new Date(v.date).toLocaleDateString('pt-BR')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-mono text-foreground">{formatCurrency(v.saleValue)}</p>
                    <p className={`font-mono text-xs ${lucro >= 0 ? 'text-primary' : 'text-destructive'}`}>Lucro: {formatCurrency(lucro)}</p>
                  </div>
                  {confirmDelete === v.id ? (
                    <div className="flex gap-1">
                      <Button size="sm" variant="destructive" onClick={() => { onDelete(v.id); setConfirmDelete(null); }} className="h-6 px-2 text-xs">Sim</Button>
                      <Button size="sm" variant="secondary" onClick={() => setConfirmDelete(null)} className="h-6 px-2 text-xs">Não</Button>
                    </div>
                  ) : (
                    <button onClick={() => setConfirmDelete(v.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
