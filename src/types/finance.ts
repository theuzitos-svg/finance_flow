export interface Transaction {
  id: string;
  type: 'receita' | 'despesa';
  description: string;
  amount: number;
  category: string;
  date: string;
}

export interface Sale {
  id: string;
  productName: string;
  saleValue: number;
  productCost: number;
  date: string;
  paymentMethod: string;
  status: 'pago' | 'pendente';
}

export interface Investment {
  id: string;
  description: string;
  amountInvested: number;
  returnObtained: number;
  date: string;
}

export interface FinanceData {
  receitas: Transaction[];
  despesas: Transaction[];
  vendas: Sale[];
  investimentos: Investment[];
}

export const CATEGORIES = [
  'Vendas', 'Serviços', 'Freelance', 'Salário', 'Outros',
  'Alimentação', 'Transporte', 'Moradia', 'Educação', 'Saúde',
  'Lazer', 'Marketing', 'Equipamentos', 'Software', 'Impostos'
];

export const PAYMENT_METHODS = ['PIX', 'Cartão de Crédito', 'Cartão de Débito', 'Boleto', 'Dinheiro', 'Transferência'];
