interface IGetSubscriptionPort {
    promocode: string;
    promo_points: number;
    tariff_id: string;
}

interface ICancelSubscriptionPort {
    cancellation_reason: string;
}

export type { IGetSubscriptionPort, ICancelSubscriptionPort };
