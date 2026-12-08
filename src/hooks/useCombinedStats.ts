import { useEffect, useMemo, useState } from 'react';
import { useTransactions } from '@/contexts/TransactionsContext';
import { useSupabaseAppointments } from './useSupabaseAppointments';
import { useAuth } from './useAuth';
import { supabase, isSupabaseConfigured } from '@/integrations/supabase/client';
import { computeRevenueStats, type PeriodRevenue } from '@/lib/revenueStats';

export interface PaymentPeriodStats {
  /** Nombre d'encaissements par mode */
  cash: number;
  card: number;
  unspecified: number;
  /** Montants par mode */
  cashAmount: number;
  cardAmount: number;
  unspecifiedAmount: number;
  /** Part du CA encaissé de la période (%) */
  cashPercent: number;
  cardPercent: number;
  unspecifiedPercent: number;
  /** CA encaissé de la période (= espèces + Bancontact + non précisé) */
  totalAmount: number;
  totalCount: number;
}

const toPaymentStats = (p: PeriodRevenue): PaymentPeriodStats => ({
  cash: p.cash.count,
  card: p.card.count,
  unspecified: p.unspecified.count,
  cashAmount: p.cash.amount,
  cardAmount: p.card.amount,
  unspecifiedAmount: p.unspecified.amount,
  cashPercent: p.cash.percent,
  cardPercent: p.card.percent,
  unspecifiedPercent: p.unspecified.percent,
  totalAmount: p.total,
  totalCount: p.count,
});

export const useCombinedStats = () => {
  const { transactions } = useTransactions();
  const { appointments } = useSupabaseAppointments();
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [salonId, setSalonId] = useState<string | null>(null);

  // Salon du compte connecté : seules ses données entrent dans le CA.
  useEffect(() => {
    if (!isSupabaseConfigured || !userId) {
      setSalonId(null);
      return;
    }
    let cancelled = false;
    supabase.rpc('get_user_salon_id', { _user_id: userId }).then(({ data }) => {
      if (!cancelled) setSalonId((data as string | null) ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const stats = useMemo(() => {
    const now = new Date();

    // CA encaissé et répartition par mode : même ensemble d'encaissements,
    // mêmes périodes (jour / semaine lundi-dimanche / mois, en heure belge).
    const revenue = computeRevenueStats(transactions, appointments, { now, salonId });

    // --- Nombre de clients (indicateur distinct du CA, calcul inchangé) ---
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now);
    const dayOfWeek = startOfWeek.getDay();
    const daysToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    startOfWeek.setDate(startOfWeek.getDate() + daysToMonday);
    startOfWeek.setHours(0, 0, 0, 0);

    const countSince = (start: Date) =>
      transactions.filter(tx => new Date(tx.transactionDate) >= start).length +
      appointments.filter(apt => new Date(apt.startTime) >= start).length;

    return {
      todayRevenue: revenue.today.total,
      todayClients: countSince(startOfToday),
      weeklyRevenue: revenue.weekly.total,
      weeklyClients: countSince(startOfWeek),
      monthlyRevenue: revenue.monthly.total,
      previousMonthRevenue: revenue.previousMonth.total,
      monthlyClients: countSince(startOfMonth),
      paymentStats: {
        today: toPaymentStats(revenue.today),
        weekly: toPaymentStats(revenue.weekly),
        monthly: toPaymentStats(revenue.monthly),
      },
    };
  }, [transactions, appointments, salonId]);

  return { stats };
};
