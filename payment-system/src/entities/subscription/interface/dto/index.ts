interface IGetSubscriptionPaddleDto {
    customer: ICustomer;
    discount: IDiscount;
}

interface ICustomer {
    pd_customer_id: string;
    user_id: string;
    created_at: string;
}

interface IDiscount {
    data: IData;
    meta: IMeta;
}

interface IData {
    id: string;
    status: string;
    description: string;
    enabled_for_checkout: boolean;
    code: string;
    type: string;
    amount: string;
    currency_code: string;
    recur: boolean;
    maximum_recurring_intervals: number;
    usage_limit: number;
    restrict_to: string[];
    expires_at: string;
    mode: string;
    times_used: number;
    custom_data: ICustomData;
    import_meta: object;
    discount_group_id: string;
    created_at: string;
    updated_at: string;
}

interface ICustomData {
    used_points: number;
}

interface IMeta {
    request_id: string;
}

interface IGetSubscriptionTbusinessDto {
    success: boolean;
    errorCode: string;
    terminalKey: string;
    status: string;
    paymentId: string;
    orderId: string;
    amount: number;
    PaymentURL: string;
}

interface IGetActiveSubscriptionDto {
    id: string;
    current_promocode: string;
    expiration_date: string;
    status: number;
    created_at: string;
    description: string;
    name: string;
}

export type { IGetSubscriptionPaddleDto, IGetSubscriptionTbusinessDto, IGetActiveSubscriptionDto };
