import { CurrencyType, MurabahaCalculationResult, ScheduleRow } from '../types';

export const USD_TO_KGS_RATE = 87.45;

export function formatMoney(amount: number, currency: CurrencyType = 'USD'): string {
  if (currency === 'KGS') {
    const kgsAmount = Math.round(amount * USD_TO_KGS_RATE);
    return `${new Intl.NumberFormat('ru-RU').format(kgsAmount)} сом`;
  }
  return `$${new Intl.NumberFormat('en-US').format(Math.round(amount))}`;
}

export function formatRawAmount(amount: number, currency: CurrencyType = 'USD'): string {
  if (currency === 'KGS') {
    const kgsAmount = Math.round(amount * USD_TO_KGS_RATE);
    return new Intl.NumberFormat('ru-RU').format(kgsAmount);
  }
  return new Intl.NumberFormat('en-US').format(Math.round(amount));
}

export function calculateMurabaha({
  priceUSD,
  downPaymentPercent,
  termMonths,
  type = 'auto',
  customAnnualMarkupPercent,
  currency = 'USD'
}: {
  priceUSD: number;
  downPaymentPercent: number; // e.g. 30
  termMonths: number; // e.g. 36
  type?: 'auto' | 'realty';
  customAnnualMarkupPercent?: number;
  currency?: CurrencyType;
}): MurabahaCalculationResult {
  // Islamic Murabaha: The company buys the asset at cost, then sells it to the customer at cost + transparent agreed profit margin.
  // The profit margin is fixed upfront and NEVER increases even if payment is delayed.
  // Standard Murabaha annual markup rate in KG Islamic financing (Bakai Bank Islamic window, Doscredobank, EcoIslamicBank etc.):
  // Fixed at 15% per annum (жылдык 15% үстөк маржа).
  const defaultAnnualMarkup = 15.0;
  const annualMarkup = customAnnualMarkupPercent !== undefined ? customAnnualMarkupPercent : defaultAnnualMarkup;

  const downPaymentAmount = (priceUSD * downPaymentPercent) / 100;
  const financedAmount = Math.max(0, priceUSD - downPaymentAmount);

  const years = termMonths / 12;
  const totalMarkupPercent = (annualMarkup / 100) * years;
  const totalMarkupAmount = financedAmount * totalMarkupPercent;

  const totalFinancedCostWithMarkup = financedAmount + totalMarkupAmount;
  const totalMurabahaPrice = downPaymentAmount + totalFinancedCostWithMarkup;
  const monthlyPayment = termMonths > 0 ? totalFinancedCostWithMarkup / termMonths : 0;

  // Generate monthly schedule
  const schedule: ScheduleRow[] = [];
  const monthlyPrincipal = termMonths > 0 ? financedAmount / termMonths : 0;
  const monthlyProfit = termMonths > 0 ? totalMarkupAmount / termMonths : 0;

  let remaining = totalFinancedCostWithMarkup;
  const now = new Date();

  for (let i = 1; i <= termMonths; i++) {
    const paymentDate = new Date(now.getFullYear(), now.getMonth() + i, 15);
    const dateStr = paymentDate.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    remaining = Math.max(0, remaining - monthlyPayment);

    schedule.push({
      month: i,
      date: dateStr,
      paymentAmount: monthlyPayment,
      principalPortion: monthlyPrincipal,
      profitPortion: monthlyProfit,
      remainingBalance: remaining,
    });
  }

  return {
    propertyPrice: priceUSD,
    downPaymentPercent,
    downPaymentAmount,
    financedAmount,
    termMonths,
    annualMarkupPercent: annualMarkup,
    totalMarkupAmount,
    totalMurabahaPrice,
    monthlyPayment,
    currency,
    schedule,
  };
}
