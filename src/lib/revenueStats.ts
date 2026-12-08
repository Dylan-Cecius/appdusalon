import { formatInTimeZone, fromZonedTime } from 'date-fns-tz';

/**
 * Calcul du chiffre d'affaires ENCAISSÉ pour l'écran Statistiques.
 *
 * Règle : le CA affiché et la répartition par mode de paiement sont calculés à
 * partir du MÊME ensemble d'encaissements et des MÊMES périodes, si bien que
 *   CA = espèces + Bancontact + mode non précisé.
 *
 * Un encaissement est :
 *  - une vente enregistrée en caisse (mode connu : espèces ou Bancontact) ;
 *  - un rendez-vous marqué « payé » dans l'agenda. L'agenda n'enregistre pas le
 *    mode de paiement : ces montants sont rangés dans « mode non précisé », jamais
 *    attribués à espèces ou à Bancontact.
 *
 * Un rendez-vous non payé (à venir, en attente ou annulé) n'est jamais compté.
 * Les jours, semaines (lundi → dimanche) et mois sont ceux de l'heure belge.
 */

export const SALON_TIME_ZONE = 'Europe/Brussels';

export type EncaissementMethod = 'cash' | 'card' | 'unspecified';

export interface Encaissement {
  id: string;
  amount: number;
  method: EncaissementMethod;
  /** Instant réel de l'encaissement (UTC). */
  at: Date;
  source: 'caisse' | 'agenda';
}

export interface TransactionLike {
  id: string;
  totalAmount: number;
  paymentMethod: string;
  /** Date telle qu'exposée par le contexte (heure de Paris/Bruxelles « à plat »). */
  transactionDate: Date;
  /** Instant réel stocké en base, quand il est connu. */
  recordedAt?: Date;
  salonId?: string;
}

export interface AppointmentLike {
  id: string;
  totalPrice: number | string;
  isPaid: boolean;
  status?: string;
  startTime: Date;
  salonId?: string;
}

const belongsToSalon = (itemSalonId: string | undefined, salonId: string | null | undefined) =>
  !salonId || !itemSalonId || itemSalonId === salonId;

/**
 * Le contexte des transactions décale la date pour afficher l'heure de Paris
 * (toZonedTime). Quand l'instant réel n'est pas fourni, on refait la conversion
 * inverse pour retrouver l'instant UTC.
 */
const transactionInstant = (tx: TransactionLike): Date =>
  tx.recordedAt ?? fromZonedTime(tx.transactionDate, SALON_TIME_ZONE);

export function collectEncaissements(
  transactions: TransactionLike[],
  appointments: AppointmentLike[],
  salonId?: string | null,
): Encaissement[] {
  const fromCaisse: Encaissement[] = transactions
    .filter((tx) => belongsToSalon(tx.salonId, salonId))
    .map((tx) => ({
      id: `tx-${tx.id}`,
      amount: Number(tx.totalAmount) || 0,
      method: tx.paymentMethod === 'cash' ? 'cash' : tx.paymentMethod === 'card' ? 'card' : 'unspecified',
      at: transactionInstant(tx),
      source: 'caisse',
    }));

  const fromAgenda: Encaissement[] = appointments
    .filter((apt) => apt.isPaid && apt.status !== 'cancelled' && belongsToSalon(apt.salonId, salonId))
    .map((apt) => ({
      id: `rdv-${apt.id}`,
      amount: Number(apt.totalPrice) || 0,
      method: 'unspecified',
      at: new Date(apt.startTime),
      source: 'agenda',
    }));

  return [...fromCaisse, ...fromAgenda];
}

/** Jour calendaire belge d'un instant, au format AAAA-MM-JJ. */
export const salonDayKey = (instant: Date): string =>
  formatInTimeZone(instant, SALON_TIME_ZONE, 'yyyy-MM-dd');

const shiftDayKey = (dayKey: string, days: number): string => {
  const d = new Date(`${dayKey}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

export interface PeriodRange {
  /** Premier jour inclus (AAAA-MM-JJ, heure belge). */
  from: string;
  /** Dernier jour inclus (AAAA-MM-JJ, heure belge). */
  to: string;
}

export function salonPeriods(now: Date): Record<'today' | 'weekly' | 'monthly' | 'previousMonth', PeriodRange> {
  const today = salonDayKey(now);
  // ISO : 1 = lundi … 7 = dimanche
  const isoWeekday = Number(formatInTimeZone(now, SALON_TIME_ZONE, 'i'));
  const monday = shiftDayKey(today, 1 - isoWeekday);
  const sunday = shiftDayKey(monday, 6);
  const monthStart = `${today.slice(0, 7)}-01`;
  const nextMonthStart = (() => {
    const d = new Date(`${monthStart}T12:00:00Z`);
    d.setUTCMonth(d.getUTCMonth() + 1);
    return d.toISOString().slice(0, 10);
  })();
  const monthEnd = shiftDayKey(nextMonthStart, -1);
  const prevMonthEnd = shiftDayKey(monthStart, -1);
  const prevMonthStart = `${prevMonthEnd.slice(0, 7)}-01`;

  return {
    today: { from: today, to: today },
    weekly: { from: monday, to: sunday },
    monthly: { from: monthStart, to: monthEnd },
    previousMonth: { from: prevMonthStart, to: prevMonthEnd },
  };
}

export interface MethodTotals {
  amount: number;
  count: number;
  /** Part du CA encaissé de la période, en %. */
  percent: number;
}

export interface PeriodRevenue {
  /** CA encaissé de la période. Toujours égal à cash + card + unspecified. */
  total: number;
  /** Nombre d'encaissements. */
  count: number;
  cash: MethodTotals;
  card: MethodTotals;
  unspecified: MethodTotals;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export function summarizePeriod(encaissements: Encaissement[], range: PeriodRange): PeriodRevenue {
  const inRange = encaissements.filter((e) => {
    const key = salonDayKey(e.at);
    return key >= range.from && key <= range.to;
  });

  const totals = (method: EncaissementMethod) => {
    const list = inRange.filter((e) => e.method === method);
    return { amount: round2(list.reduce((s, e) => s + e.amount, 0)), count: list.length };
  };
  const cash = totals('cash');
  const card = totals('card');
  const unspecified = totals('unspecified');
  const total = round2(cash.amount + card.amount + unspecified.amount);
  const pct = (amount: number) => (total > 0 ? (amount / total) * 100 : 0);

  return {
    total,
    count: inRange.length,
    cash: { ...cash, percent: pct(cash.amount) },
    card: { ...card, percent: pct(card.amount) },
    unspecified: { ...unspecified, percent: pct(unspecified.amount) },
  };
}

export interface RevenueStats {
  today: PeriodRevenue;
  weekly: PeriodRevenue;
  monthly: PeriodRevenue;
  previousMonth: PeriodRevenue;
}

export function computeRevenueStats(
  transactions: TransactionLike[],
  appointments: AppointmentLike[],
  options: { now?: Date; salonId?: string | null } = {},
): RevenueStats {
  const encaissements = collectEncaissements(transactions, appointments, options.salonId);
  const periods = salonPeriods(options.now ?? new Date());
  return {
    today: summarizePeriod(encaissements, periods.today),
    weekly: summarizePeriod(encaissements, periods.weekly),
    monthly: summarizePeriod(encaissements, periods.monthly),
    previousMonth: summarizePeriod(encaissements, periods.previousMonth),
  };
}
