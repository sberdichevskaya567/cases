import { lazy } from 'react';

import { LoadComponent } from '@/shared/component/load-component';

export const SubscriptionPage = LoadComponent(lazy(async () => import('@/pages/profile/subscription/page')));
