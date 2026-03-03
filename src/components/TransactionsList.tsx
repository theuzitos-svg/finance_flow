import { useState } from 'react';
import { Transaction, CATEGORIES } from '@/types/finance';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface TransactionsListProps {
  receitas: Transaction[];
  despesas: Transaction[];
  onDelete: (id: string, type: 'receita' | 'despesa') => void;
}

function formatCurrency(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function TransactionsList({ receitas, despesas, onDelete }: TransactionsListProps) {
  const [filterMonth, setFilterMonth] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const allTransactions = [
    ...receitas.map(t => ({ ...t, _type: 'receita' as const })),
    ...despesas.map(t => ({ ...t, _type: 'despesa' as const })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const months = Array.from(new Set(allTransactions.map(t => t.date.slice(0, 7)))).sort().reverse();

  const filtered = allTransactions.filter(t => {
    if (filterMonth !== 'all' && !t.date.startsWith(filterMonth)) return false;
    if (filterType !== 'all' && t._type !== filterType) return false;
    if (filterCategory !== 'all' && t.category !== filterCategory) return false;
    return true;
  });

  return (
    <div className="bg-card rounded-lg p-5 gradient-border">
      <h3 className="text-lg font-semibold text-foreground mb-4">Movimentações</h3>

      <div className="flex flex-wrap gap-2 mb-4">
        <Select value={filterMonth} onValueChange={setFilterMonth}>
          <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue placeholder="Mês" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os meses</SelectItem>
            {months.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-[120px] h-8 text-xs"><SelectValue placeholder="Tipo" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="receita">Receitas</SelectItem>
            <SelectItem value="despesa">Despesas</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue placeholder="Categoria" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-4">Nenhuma movimentação encontrada</p>
      ) : (
        <div className="space-y-2 max-h-[350px] overflow-y-auto">
          {filtered.map(t => (
            <div key={t.id} className="flex items-center justify-between bg-secondary/30 rounded-md px-3 py-2 text-sm">
              <div>
                <span className="text-foreground">{t.description}</span>
                <div className="flex gap-2 text-xs text-muted-foreground">
                  <span>{t.category}</span>
                  <span>·</span>
                  <span>{new Date(t.date).toLocaleDateString('pt-BR')}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`font-mono font-medium ${t._type === 'receita' ? 'text-primary' : 'text-destructive'}`}>
                  {t._type === 'receita' ? '+' : '-'}{formatCurrency(t.amount)}
                </span>
                {confirmDelete === t.id ? (
                  <div className="flex gap-1">
                    <Button size="sm" variant="destructive" onClick={() => { onDelete(t.id, t._type); setConfirmDelete(null); }} className="h-6 px-2 text-xs">Sim</Button>
                    <Button size="sm" variant="secondary" onClick={() => setConfirmDelete(null)} className="h-6 px-2 text-xs">Não</Button>
                  </div>
                ) : (
                  <button onClick={() => setConfirmDelete(t.id)} className="text-muted-foreground hover:text-destructive transition-colors">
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
