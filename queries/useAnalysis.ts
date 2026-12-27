import { useCallback } from "react";
import { useQuery, useQueries, useQueryClient } from "@tanstack/react-query";
import {
  fetchExpensesCategories,
  fetchExpensesDetect,
  fetchExpensesRatio,
  fetchExpensesRecurring,
  fetchExpensesVariable,
  fetchRevenuesCashflow,
  fetchRevenuesFrequency,
  fetchRevenuesMonthly,
  fetchRevenuesSources,
  fetchRevenuesVariation,
  fetchBalanceAverage,
  fetchBalanceExtremes,
  fetchBalanceOverdrafts,
  fetchBalanceNegativePeriods,
  fetchBalanceVolatility,
  fetchDebtsDetect,
  fetchDebtTotal,
  fetchDebtMonthlyPayments,
  fetchDebtRatio,
  fetchDebtRepaymentHistory,
  fetchSavingsRate,
  fetchSavingsFrequency,
  fetchSavingsRetention,
  fetchFullOverview,
  AnalyticsQueryDto,
  RevenueVariationQueryDto,
} from "@/services/analytics";
import { useAuthStore } from "@/stores/authStore";

const useCustomerId = () => useAuthStore((s) => s.bankCustomerId);

export function useExpensesCategories(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["expenses-categories", customerId, query],
    queryFn: () => fetchExpensesCategories(customerId!, query),
    enabled: !!customerId,
  });
}

export function useExpensesDetect(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["expenses-detect", customerId, query],
    queryFn: () => fetchExpensesDetect(customerId!, query),
    enabled: !!customerId,
  });
}

export function useExpensesRatio(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["expenses-ratio", customerId, query],
    queryFn: () => fetchExpensesRatio(customerId!, query),
    enabled: !!customerId,
  });
}

export function useExpensesRecurring(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["expenses-recurring", customerId, query],
    queryFn: () => fetchExpensesRecurring(customerId!, query),
    enabled: !!customerId,
  });
}

export function useExpensesVariable(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["expenses-variable", customerId, query],
    queryFn: () => fetchExpensesVariable(customerId!, query),
    enabled: !!customerId,
  });
}

export function useRevenuesCashflow(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["revenues-cashflow", customerId, query],
    queryFn: () => fetchRevenuesCashflow(customerId!, query),
    enabled: !!customerId,
  });
}

export function useRevenuesMonthly(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["revenues-monthly", customerId, query],
    queryFn: () => fetchRevenuesMonthly(customerId!, query),
    enabled: !!customerId,
  });
}

export function useRevenuesSources(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["revenues-sources", customerId, query],
    queryFn: () => fetchRevenuesSources(customerId!, query),
    enabled: !!customerId,
  });
}

export function useRevenuesFrequency(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["revenues-frequency", customerId, query],
    queryFn: () => fetchRevenuesFrequency(customerId!, query),
    enabled: !!customerId,
  });
}

export function useRevenuesVariation(query?: RevenueVariationQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["revenues-variation", customerId, query],
    queryFn: () => fetchRevenuesVariation(customerId!, query),
    enabled: !!customerId,
  });
}

export function useBalanceAverage(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["balance-average", customerId, query],
    queryFn: () => fetchBalanceAverage(customerId!, query),
    enabled: !!customerId,
  });
}

export function useBalanceExtremes(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["balance-extremes", customerId, query],
    queryFn: () => fetchBalanceExtremes(customerId!, query),
    enabled: !!customerId,
  });
}

export function useBalanceOverdrafts(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["balance-overdrafts", customerId, query],
    queryFn: () => fetchBalanceOverdrafts(customerId!, query),
    enabled: !!customerId,
  });
}

export function useBalanceNegativePeriods(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["balance-negative-periods", customerId, query],
    queryFn: () => fetchBalanceNegativePeriods(customerId!, query),
    enabled: !!customerId,
  });
}

export function useBalanceVolatility(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["balance-volatility", customerId, query],
    queryFn: () => fetchBalanceVolatility(customerId!, query),
    enabled: !!customerId,
  });
}

export function useDebtsDetect(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["debts-detect", customerId, query],
    queryFn: () => fetchDebtsDetect(customerId!, query),
    enabled: !!customerId,
  });
}

export function useDebtTotal(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["debt-total", customerId, query],
    queryFn: () => fetchDebtTotal(customerId!, query),
    enabled: !!customerId,
  });
}

export function useDebtMonthlyPayments(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["debt-monthly-payments", customerId, query],
    queryFn: () => fetchDebtMonthlyPayments(customerId!, query),
    enabled: !!customerId,
  });
}

export function useDebtRatio(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["debt-ratio", customerId, query],
    queryFn: () => fetchDebtRatio(customerId!, query),
    enabled: !!customerId,
  });
}

export function useDebtRepaymentHistory(query?: RevenueVariationQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["debt-repayment-history", customerId, query],
    queryFn: () => fetchDebtRepaymentHistory(customerId!, query),
    enabled: !!customerId,
  });
}

export function useSavingsRate(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["savings-rate", customerId, query],
    queryFn: () => fetchSavingsRate(customerId!, query),
    enabled: !!customerId,
  });
}

export function useSavingsFrequency(query?: RevenueVariationQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["savings-frequency", customerId, query],
    queryFn: () => fetchSavingsFrequency(customerId!, query),
    enabled: !!customerId,
  });
}

export function useSavingsRetention(query?: RevenueVariationQueryDto) {
  const customerId = useCustomerId();
  return useQuery({
    queryKey: ["savings-retention", customerId, query],
    queryFn: () => fetchSavingsRetention(customerId!, query),
    enabled: !!customerId,
  });
}

const fullOverview = (customerId: string | null, query?: AnalyticsQueryDto) => ({
  queryKey: ["full-overview", customerId, query],
  queryFn: () => fetchFullOverview(customerId!, query),
});

export function useFullOverview(query?: AnalyticsQueryDto) {
  const customerId = useCustomerId();
  return useQuery({ ...fullOverview(customerId, query), enabled: !!customerId });
}

/** Charge les totaux avant d'ouvrir l'écran qui les montre. */
export function usePrefetchOverview() {
  const queries = useQueryClient();
  const customerId = useCustomerId();
  return useCallback(
    async (query?: AnalyticsQueryDto) => {
      if (customerId) await queries.prefetchQuery(fullOverview(customerId, query));
    },
    [customerId, queries],
  );
}

/** Les totaux de plusieurs mois à la fois. Un mois sans chiffres reste vide, sans bloquer les autres. */
export function useOverviews(months: { year: number; month: number }[]) {
  const customerId = useCustomerId();
  return useQueries({
    queries: months.map(({ year, month }) => ({ ...fullOverview(customerId, { year, month }), enabled: !!customerId })),
  });
}
