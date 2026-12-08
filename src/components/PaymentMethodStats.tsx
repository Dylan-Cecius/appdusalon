import { Card } from '@/components/ui/card';
import { CreditCard, Banknote, CalendarCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PaymentPeriodStats } from '@/hooks/useCombinedStats';

interface PaymentStats {
  today: PaymentPeriodStats;
  weekly: PaymentPeriodStats;
  monthly: PaymentPeriodStats;
}

interface PaymentMethodStatsProps {
  paymentStats: PaymentStats;
}

const encaissementsLabel = (n: number) => `${n} encaissement${n > 1 ? 's' : ''}`;

interface MethodRowProps {
  label: string;
  icon: LucideIcon;
  amount: number;
  count: number;
  percent: number;
  tone: string;
  bar: string;
  bg: string;
}

const MethodRow = ({ label, icon: Icon, amount, count, percent, tone, bar, bg }: MethodRowProps) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <div className={`p-1 rounded shrink-0 ${bg}`}>
          <Icon className={`h-4 w-4 ${tone}`} />
        </div>
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className={`font-semibold whitespace-nowrap ${tone}`}>{amount.toFixed(2)}€</div>
    </div>
    <div className="w-full bg-secondary rounded-full h-2">
      <div
        className={`${bar} h-2 rounded-full transition-all duration-300`}
        style={{ width: `${percent}%` }}
      ></div>
    </div>
    <div className="text-xs text-muted-foreground text-right">
      {encaissementsLabel(count)} • {percent.toFixed(1)}%
    </div>
  </div>
);

const PaymentMethodStats = ({ paymentStats }: PaymentMethodStatsProps) => {
  const periods = [
    { title: 'Aujourd\'hui', data: paymentStats.today },
    { title: 'Cette semaine', data: paymentStats.weekly },
    { title: 'Ce mois', data: paymentStats.monthly },
  ];
  const monthly = paymentStats.monthly;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-1 text-primary">💳 Méthodes de paiement</h3>
        <p className="text-xs text-muted-foreground">
          Répartition du CA encaissé. « Mode non précisé » = rendez-vous marqués payés dans l'agenda,
          dont le mode de paiement n'est pas enregistré.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 2xl:grid-cols-3 gap-4">
        {periods.map((period, index) => (
          <Card key={index} className="p-4" data-testid={`payment-period-${index}`}>
            <h4 className="font-medium mb-4 text-center">{period.title}</h4>

            <div className="space-y-4">
              <MethodRow
                label="Espèces"
                icon={Banknote}
                amount={period.data.cashAmount}
                count={period.data.cash}
                percent={period.data.cashPercent}
                tone="text-green-600"
                bar="bg-green-600"
                bg="bg-green-500/10"
              />
              <MethodRow
                label="Bancontact"
                icon={CreditCard}
                amount={period.data.cardAmount}
                count={period.data.card}
                percent={period.data.cardPercent}
                tone="text-blue-600"
                bar="bg-blue-600"
                bg="bg-blue-500/10"
              />
              {period.data.unspecified > 0 && (
                <MethodRow
                  label="Non précisé"
                  icon={CalendarCheck}
                  amount={period.data.unspecifiedAmount}
                  count={period.data.unspecified}
                  percent={period.data.unspecifiedPercent}
                  tone="text-muted-foreground"
                  bar="bg-muted-foreground"
                  bg="bg-muted"
                />
              )}

              {/* Total : identique au CA encaissé de la période */}
              <div className="pt-2 border-t space-y-1">
                <div className="flex justify-between text-sm font-medium">
                  <span>Total encaissé</span>
                  <span>{period.data.totalAmount.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Encaissements</span>
                  <span>{period.data.totalCount}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Summary */}
      <Card className="p-4 bg-gradient-to-r from-card to-muted/20">
        <h4 className="font-medium mb-3">Répartition globale du mois</h4>
        <div className={`grid gap-4 ${monthly.unspecified > 0 ? 'grid-cols-3' : 'grid-cols-2'}`}>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {monthly.cashAmount.toFixed(2)}€
            </div>
            <div className="text-sm text-muted-foreground mb-1">Espèces</div>
            <div className="text-xs text-muted-foreground">
              {encaissementsLabel(monthly.cash)} • {monthly.cashPercent.toFixed(1)}%
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {monthly.cardAmount.toFixed(2)}€
            </div>
            <div className="text-sm text-muted-foreground mb-1">Bancontact</div>
            <div className="text-xs text-muted-foreground">
              {encaissementsLabel(monthly.card)} • {monthly.cardPercent.toFixed(1)}%
            </div>
          </div>
          {monthly.unspecified > 0 && (
            <div className="text-center">
              <div className="text-2xl font-bold text-muted-foreground mb-1">
                {monthly.unspecifiedAmount.toFixed(2)}€
              </div>
              <div className="text-sm text-muted-foreground mb-1">Mode non précisé</div>
              <div className="text-xs text-muted-foreground">
                {encaissementsLabel(monthly.unspecified)} • {monthly.unspecifiedPercent.toFixed(1)}%
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default PaymentMethodStats;
