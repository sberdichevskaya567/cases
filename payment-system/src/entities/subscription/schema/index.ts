import Joi, { CustomHelpers } from 'joi';

import { ICancelSubscriptionPort, ITariffSelectionForm } from '@/entities/subscription';
import { IUserDto } from '@/entities/user';

const MAX_COMMENT_LENGTH = 1023;

const COMMENT_REGEXP = /^[0-9a-zA-Zа-яА-ЯёЁ ~.,;:\n!@#$%^&*()_+-=`'"№?{}[\]<>]+$/;

const CanselSubscriptionSchema = Joi.object<ICancelSubscriptionPort>({
    cancellation_reason: Joi.string().required().max(MAX_COMMENT_LENGTH).regex(COMMENT_REGEXP)
});

const GetSubscriptionSchema = (user: IUserDto | undefined) =>
    Joi.object<ITariffSelectionForm>({
        promocode: Joi.string()
            .allow('', null)
            .optional()
            .custom((value: string, helper: CustomHelpers) => {
                if (value === user?.promocode) {
                    return helper.error('promocode.own_promotional_code');
                }
                return value;
            }),
        promo_points: Joi.number(),
        tariff_id: Joi.string().required(),
        privacy_policy: Joi.boolean().required()
    });

export { CanselSubscriptionSchema, GetSubscriptionSchema };
