import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Transaction } from '@/types/finance';

interface MonthlyChartProps {
  receitas: Transaction[];
  despesas: Transaction[];
}

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export function MonthlyChart({ receitas, despesas }: MonthlyChartProps) {
  const chartData = useMemo(() => {
    const year = new Date().getFullYear();
    return MONTHS.map((month, i) => {
      const monthStr = String(i + 1).padStart(2, '0');
      const prefix = `${year}-${monthStr}`;
      const rec = receitas.filter(t => t.date.startsWith(prefix)).reduce((s, t) => s + t.amount, 0);
      const desp = despesas.filter(t => t.date.startsWith(prefix)).reduce((s, t) => s + t.amount, 0);
      return { name: month, receitas: rec, despesas: desp };
    });
  }, [receitas, despesas]);

  return (
    <div className="bg-card rounded-lg p-5 gradient-border">
      <h3 className="text-lg font-semibold text-foreground mb-4">Evolução Mensal</h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(160 6% 18%)" />
            <XAxis dataKey="name" stroke="hsl(155 8% 50%)" fontSize={12} />
            <YAxis stroke="hsl(155 8% 50%)" fontSize={12} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(160 8% 12%)',
                border: '1px solid hsl(160 6% 18%)',
                borderRadius: '8px',
                color: 'hsl(150 20% 92%)',
              }}
              formatter={(value: number) => [`R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, '']}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="receitas"
              name="Receitas"
              stroke="hsl(155 100% 50%)"
              strokeWidth={2}
              dot={{ fill: 'hsl(155 100% 50%)', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="despesas"
              name="Despesas"
              stroke="hsl(0 72% 51%)"
              strokeWidth={2}
              dot={{ fill: 'hsl(0 72% 51%)', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
