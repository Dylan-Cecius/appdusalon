import { describe, it, expect } from 'vitest';
import { toZonedTime } from 'date-fns-tz';
import {
  computeRevenueStats,
  salonDayKey,
  salonPeriods,
  type AppointmentLike,
  type TransactionLike,
} from '../revenueStats';

const SALON = 'salon-a';
const OTHER_SALON = 'salon-b';

// Mardi 8 décembre 2026, 15:00 à Bruxelles (14:00 UTC)
const NOW = new Date('2026-12-08T14:00:00Z');

let seq = 0;
const sale = (amount: number, method: 'cash' | 'card', isoInstant: string, salonId = SALON): TransactionLike => {
  const at = new Date(isoInstant);
  return {
    id: `t${++seq}`,
    totalAmount: amount,
    paymentMethod: method,
    // Comme le contexte : date « décalée » pour l'affichage + instant réel
    transactionDate: toZonedTime(at, 'Europe/Paris'),
    recordedAt: at,
    salonId,
  };
};

const rdv = (
  price: number,
  isoStart: string,
  opts: Partial<Pick<AppointmentLike, 'isPaid' | 'status' | 'salonId'>> = {},
): AppointmentLike => ({
  id: `a${++seq}`,
  totalPrice: price,
  startTime: new Date(isoStart),
  isPaid: opts.isPaid ?? false,
  status: opts.status ?? 'scheduled',
  salonId: opts.salonId ?? SALON,
});

describe('CA encaissé et répartition par mode de paiement', () => {
  it('une vente espèces de 25 € + une vente Bancontact de 15 € = 40 € encaissés, 2 transactions', () => {
    const stats = computeRevenueStats(
      [sale(25, 'cash', '2026-12-08T09:10:00Z'), sale(15, 'card', '2026-12-08T10:20:00Z')],
      [],
      { now: NOW, salonId: SALON },
    );

    for (const period of [stats.today, stats.weekly, stats.monthly]) {
      expect(period.total).toBe(40);
      expect(period.count).toBe(2);
      expect(period.cash).toMatchObject({ amount: 25, count: 1 });
      expect(period.card).toMatchObject({ amount: 15, count: 1 });
      expect(period.unspecified).toMatchObject({ amount: 0, count: 0 });
      expect(period.cash.percent).toBeCloseTo(62.5);
      expect(period.card.percent).toBeCloseTo(37.5);
    }
  });

  it("un rendez-vous non payé n'entre pas dans le CA encaissé", () => {
    const stats = computeRevenueStats(
      [sale(25, 'cash', '2026-12-08T09:10:00Z')],
      [
        rdv(45, '2026-12-08T08:00:00Z'), // passé, non payé
        rdv(75, '2026-12-08T16:00:00Z'), // plus tard aujourd'hui (prévisionnel)
        rdv(30, '2026-12-10T09:00:00Z'), // plus tard cette semaine (prévisionnel)
        rdv(20, '2026-12-08T07:00:00Z', { status: 'cancelled', isPaid: true }), // annulé
      ],
      { now: NOW, salonId: SALON },
    );
    expect(stats.today.total).toBe(25);
    expect(stats.weekly.total).toBe(25);
    expect(stats.monthly.total).toBe(25);
    expect(stats.monthly.count).toBe(1);
  });

  it('un rendez-vous payé dans l\'agenda est compté en « mode non précisé », jamais en espèces ou Bancontact', () => {
    const stats = computeRevenueStats(
      [sale(25, 'cash', '2026-12-08T09:10:00Z')],
      [rdv(40, '2026-12-08T08:00:00Z', { isPaid: true, status: 'completed' })],
      { now: NOW, salonId: SALON },
    );
    expect(stats.today.total).toBe(65);
    expect(stats.today.cash).toMatchObject({ amount: 25, count: 1 });
    expect(stats.today.card).toMatchObject({ amount: 0, count: 0 });
    expect(stats.today.unspecified).toMatchObject({ amount: 40, count: 1 });
    expect(stats.today.cash.amount + stats.today.card.amount + stats.today.unspecified.amount).toBe(stats.today.total);
  });

  it("les ventes et rendez-vous d'un autre salon ne sont pas inclus", () => {
    const stats = computeRevenueStats(
      [sale(25, 'cash', '2026-12-08T09:10:00Z'), sale(99, 'card', '2026-12-08T09:30:00Z', OTHER_SALON)],
      [rdv(50, '2026-12-08T08:00:00Z', { isPaid: true, status: 'completed', salonId: OTHER_SALON })],
      { now: NOW, salonId: SALON },
    );
    expect(stats.monthly.total).toBe(25);
    expect(stats.monthly.count).toBe(1);
    expect(stats.monthly.card.amount).toBe(0);
    expect(stats.monthly.unspecified.amount).toBe(0);
  });

  describe('heure belge', () => {
    it('une vente à 00:30 (heure belge) est classée le jour même, pas la veille', () => {
      // 23:30 UTC le 8 = 00:30 le 9 décembre à Bruxelles (UTC+1)
      const lateSale = sale(30, 'card', '2026-12-08T23:30:00Z');
      expect(salonDayKey(lateSale.recordedAt!)).toBe('2026-12-09');

      const onThe8th = computeRevenueStats([lateSale], [], { now: new Date('2026-12-08T22:00:00Z') });
      expect(onThe8th.today.total).toBe(0);

      const onThe9th = computeRevenueStats([lateSale], [], { now: new Date('2026-12-09T10:00:00Z') });
      expect(onThe9th.today.total).toBe(30);
      expect(onThe9th.today.card.count).toBe(1);
    });

    it('une vente à 23:50 (heure belge) reste le jour même, y compris en heure d\'été', () => {
      // 21:50 UTC le 14 juillet = 23:50 le 14 à Bruxelles (UTC+2)
      const summerSale = sale(18, 'cash', '2026-07-14T21:50:00Z');
      expect(salonDayKey(summerSale.recordedAt!)).toBe('2026-07-14');
      const stats = computeRevenueStats([summerSale], [], { now: new Date('2026-07-14T22:05:00Z') });
      // 22:05 UTC = 00:05 le 15 à Bruxelles : la vente appartient à hier
      expect(stats.today.total).toBe(0);
      expect(stats.weekly.total).toBe(18);
    });

    it('une vente le 30 novembre à 23:59 (heure belge) compte pour novembre, pas décembre', () => {
      const lastNovember = sale(45, 'cash', '2026-11-30T22:59:00Z');
      const stats = computeRevenueStats([lastNovember], [], { now: NOW });
      expect(stats.monthly.total).toBe(0);
      expect(stats.previousMonth.total).toBe(45);
    });

    it('la semaine va du lundi au dimanche (heure belge)', () => {
      expect(salonPeriods(NOW).weekly).toEqual({ from: '2026-12-07', to: '2026-12-13' });
      // Dimanche 6 décembre 23:30 à Bruxelles = semaine précédente
      const sundayNight = sale(20, 'card', '2026-12-06T22:30:00Z');
      // Lundi 7 décembre 00:10 à Bruxelles = cette semaine
      const mondayMorning = sale(35, 'cash', '2026-12-06T23:10:00Z');
      const stats = computeRevenueStats([sundayNight, mondayMorning], [], { now: NOW });
      expect(stats.weekly.total).toBe(35);
      expect(stats.monthly.total).toBe(55);
    });

    it("sans l'instant brut, la date « décalée » du contexte donne le même classement", () => {
      const at = new Date('2026-12-08T23:30:00Z');
      const legacy: TransactionLike = {
        id: 'legacy',
        totalAmount: 12,
        paymentMethod: 'cash',
        transactionDate: toZonedTime(at, 'Europe/Paris'),
      };
      const stats = computeRevenueStats([legacy], [], { now: new Date('2026-12-09T10:00:00Z') });
      expect(stats.today.total).toBe(12);
    });
  });

  it('le total est toujours égal à la somme des modes, quelle que soit la période', () => {
    const txs: TransactionLike[] = [];
    const apts: AppointmentLike[] = [];
    for (let i = 0; i < 200; i++) {
      const instant = new Date(NOW.getTime() - i * 3 * 3600_000).toISOString();
      txs.push(sale(10 + (i % 7) * 5.5, i % 3 ? 'card' : 'cash', instant, i % 11 ? SALON : OTHER_SALON));
      apts.push(rdv(20 + (i % 5) * 10, instant, { isPaid: i % 2 === 0, status: i % 9 ? 'completed' : 'cancelled' }));
    }
    const stats = computeRevenueStats(txs, apts, { now: NOW, salonId: SALON });
    for (const p of [stats.today, stats.weekly, stats.monthly, stats.previousMonth]) {
      expect(Math.round((p.cash.amount + p.card.amount + p.unspecified.amount) * 100) / 100).toBe(p.total);
      expect(p.cash.count + p.card.count + p.unspecified.count).toBe(p.count);
    }
  });
});
