import { useFinanceData } from '@/hooks/useFinanceData';
import { StatsCards } from '@/components/StatsCards';
import { MonthlyChart } from '@/components/MonthlyChart';
import { InvestmentsSection } from '@/components/InvestmentsSection';
import { SalesModule } from '@/components/SalesModule';
import { TransactionsList } from '@/components/TransactionsList';
import { NewTransactionDialog } from '@/components/NewTransactionDialog';
import { BackupRestore } from '@/components/BackupRestore';

const Index = () => {
  const {
    data, addTransaction, deleteTransaction, addSale, deleteSale,
    addInvestment, deleteInvestment, clearAll, exportBackup, importBackup,
    totalReceitas, totalDespesas, saldo, totalInvestido, totalRetorno, roi,
  } = useFinanceData();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground glow-green-text">Faturamento</h1>
            <p className="text-muted-foreground mt-1">Gerencie suas receitas e despesas</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
            <BackupRestore onExport={exportBackup} onImport={importBackup} onClearAll={clearAll} />
            <NewTransactionDialog onAdd={addTransaction} />
          </div>
        </div>

        {/* Stats */}
        <StatsCards totalReceitas={totalReceitas} totalDespesas={totalDespesas} saldo={saldo} roi={roi} />

        {/* Chart */}
        <MonthlyChart receitas={data.receitas} despesas={data.despesas} />

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <InvestmentsSection
            investimentos={data.investimentos}
            totalInvestido={totalInvestido}
            totalRetorno={totalRetorno}
            onAdd={addInvestment}
            onDelete={deleteInvestment}
          />
          <SalesModule vendas={data.vendas} onAdd={addSale} onDelete={deleteSale} />
        </div>

        {/* Transactions */}
        <TransactionsList receitas={data.receitas} despesas={data.despesas} onDelete={deleteTransaction} />
      </div>
    </div>
  );
};

export default Index;
