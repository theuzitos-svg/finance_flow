import { useState, useCallback, useEffect } from 'react';
import { FinanceData, Transaction, Sale, Investment } from '@/types/finance';

const STORAGE_KEY = 'finance-dashboard-data';

const defaultData: FinanceData = {
  receitas: [],
  despesas: [],
  vendas: [],
  investimentos: [],
};

function loadData(): FinanceData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return defaultData;
}

function saveData(data: FinanceData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useFinanceData() {
  const [data, setData] = useState<FinanceData>(loadData);

  useEffect(() => { saveData(data); }, [data]);

  const addTransaction = useCallback((t: Omit<Transaction, 'id'>) => {
    const entry: Transaction = { ...t, id: crypto.randomUUID() };
    setData(prev => ({
      ...prev,
      [t.type === 'receita' ? 'receitas' : 'despesas']: [
        ...prev[t.type === 'receita' ? 'receitas' : 'despesas'],
        entry,
      ],
    }));
  }, []);

  const deleteTransaction = useCallback((id: string, type: 'receita' | 'despesa') => {
    const key = type === 'receita' ? 'receitas' : 'despesas';
    setData(prev => ({ ...prev, [key]: prev[key].filter(t => t.id !== id) }));
  }, []);

  const addSale = useCallback((s: Omit<Sale, 'id'>) => {
    setData(prev => ({ ...prev, vendas: [...prev.vendas, { ...s, id: crypto.randomUUID() }] }));
  }, []);

  const deleteSale = useCallback((id: string) => {
    setData(prev => ({ ...prev, vendas: prev.vendas.filter(s => s.id !== id) }));
  }, []);

  const addInvestment = useCallback((i: Omit<Investment, 'id'>) => {
    setData(prev => ({ ...prev, investimentos: [...prev.investimentos, { ...i, id: crypto.randomUUID() }] }));
  }, []);

  const deleteInvestment = useCallback((id: string) => {
    setData(prev => ({ ...prev, investimentos: prev.investimentos.filter(i => i.id !== id) }));
  }, []);

  const clearAll = useCallback(() => { setData(defaultData); }, []);

  const exportBackup = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const date = new Date().toISOString().split('T')[0];
    a.href = url;
    a.download = `backup-financas-${date}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [data]);

  const importBackup = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string) as FinanceData;
        if (imported.receitas && imported.despesas && imported.vendas && imported.investimentos) {
          setData(imported);
        }
      } catch {}
    };
    reader.readAsText(file);
  }, []);

  const totalReceitas = data.receitas.reduce((s, t) => s + t.amount, 0);
  const totalDespesas = data.despesas.reduce((s, t) => s + t.amount, 0);
  const saldo = totalReceitas - totalDespesas;
  const totalInvestido = data.investimentos.reduce((s, i) => s + i.amountInvested, 0);
  const totalRetorno = data.investimentos.reduce((s, i) => s + i.returnObtained, 0);
  const roi = totalInvestido > 0 ? ((totalRetorno - totalInvestido) / totalInvestido) * 100 : 0;

  return {
    data,
    addTransaction,
    deleteTransaction,
    addSale,
    deleteSale,
    addInvestment,
    deleteInvestment,
    clearAll,
    exportBackup,
    importBackup,
    totalReceitas,
    totalDespesas,
    saldo,
    totalInvestido,
    totalRetorno,
    roi,
  };
}
