import { DollarSign, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

interface StatsCardsProps {
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
  roi: number;
}

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function StatsCards({ totalReceitas, totalDespesas, saldo, roi }: StatsCardsProps) {
  const cards = [
    {
      title: 'Total Receitas',
      value: formatCurrency(totalReceitas),
      icon: TrendingUp,
      variant: 'income' as const,
    },
    {
      title: 'Total Despesas',
      value: formatCurrency(totalDespesas),
      icon: TrendingDown,
      variant: 'expense' as const,
    },
    {
      title: 'Saldo Atual',
      value: formatCurrency(saldo),
      icon: DollarSign,
      variant: saldo >= 0 ? 'income' as const : 'expense' as const,
    },
    {
      title: 'ROI',
      value: `${roi.toFixed(1)}%`,
      icon: BarChart3,
      variant: roi >= 0 ? 'income' as const : 'expense' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <div
          key={card.title}
          className="bg-card rounded-lg p-5 card-hover gradient-border"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground font-medium">{card.title}</span>
            <card.icon className={`w-5 h-5 ${card.variant === 'income' ? 'text-primary' : 'text-destructive'}`} />
          </div>
          <p className={`text-2xl font-bold font-mono ${card.variant === 'income' ? 'text-primary' : 'text-destructive'}`}>
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}
