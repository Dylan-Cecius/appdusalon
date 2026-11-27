import SubscriptionManagement from '@/components/SubscriptionManagement';
import MainLayout from '@/components/MainLayout';
import { Navigate } from 'react-router-dom';
import { IS_STORE_APP } from '@/hooks/useSubscriptionRights';

const SubscriptionPage = () => {
  // Pas de page d'abonnement dans l'app des boutiques
  if (IS_STORE_APP) return <Navigate to="/dashboard" replace />;

  return (
    <MainLayout>
      <div className="space-y-6">
        <SubscriptionManagement />
      </div>
    </MainLayout>
  );
};

export default SubscriptionPage;
