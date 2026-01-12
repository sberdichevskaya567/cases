import { BACKEND_HTTPS_SERVICES } from '@/shared/api';
import {
    ICancelSubscriptionPort,
    IGetActiveSubscriptionDto,
    IGetSubscriptionPaddleDto,
    IGetSubscriptionPort,
    IGetSubscriptionTbusinessDto
} from '@/entities/subscription/interface';

const BASE_PATH = '/subscription';

const getSubscriptionPaddle = async ({ ...port }: IGetSubscriptionPort): Promise<IGetSubscriptionPaddleDto> => {
    return BACKEND_HTTPS_SERVICES.post(`${BASE_PATH}/paddle`, { ...port }).then((res) => res.data);
};

const getSubscriptionTbusiness = async ({ ...port }: IGetSubscriptionPort): Promise<IGetSubscriptionTbusinessDto> => {
    return BACKEND_HTTPS_SERVICES.post(`${BASE_PATH}/tbusiness`, { ...port }).then((res) => res.data);
};

const getActiveSubscription = async (): Promise<IGetActiveSubscriptionDto> => {
    return BACKEND_HTTPS_SERVICES.get(`${BASE_PATH}`).then((res) => res.data);
};

const cancelSubscription = async ({ ...port }: ICancelSubscriptionPort): Promise<void> => {
    return BACKEND_HTTPS_SERVICES.post(`${BASE_PATH}/cancel`, { ...port }).then((res) => res.data);
};

const renewSubscription = async (): Promise<void> => {
    return BACKEND_HTTPS_SERVICES.post(`${BASE_PATH}/renew`).then((res) => res.data);
};

export {
    getSubscriptionTbusiness,
    getSubscriptionPaddle,
    getActiveSubscription,
    cancelSubscription,
    renewSubscription
};
