import { useForm } from 'react-hook-form';

import { isEqual, pick } from 'lodash-es';

import { enqueueSnackbar } from 'notistack';

import { useMemo } from 'react';

import { useTranslation } from 'react-i18next';

import { useUserSettingsChangeCase } from '@/entities/user';
import { IUserSettingsPort } from '@/entities/user/interface';
import { useAuthStore } from '@/entities/auth';
import i18n from '@/i18n';

const useChangeSettingsPresenter = () => {
    const { user } = useAuthStore();
    const { mutateAsync, isPending } = useUserSettingsChangeCase();

    const defaultValues = useMemo(
        () => pick(user?.settings, ['interface_language', 'calculate_statistics', 'disable_screen_turnoff']),
        [user?.settings]
    );

    const form = useForm<IUserSettingsPort>({
        defaultValues
    });
    const { t } = useTranslation();

    const handleSubmit = form.handleSubmit((data: IUserSettingsPort): void => {
        if (!isEqual(data, defaultValues)) {
            void mutateAsync(data);

            const lang = (() => {
                switch (Number(data.interface_language)) {
                    case 0:
                        return 'ru';
                    case 1:
                        return 'en';
                    case 2:
                        return 'it';
                    default:
                        return 'ru';
                }
            })();

            localStorage.setItem('lang', lang);
            i18n.changeLanguage(lang);

            enqueueSnackbar(t('modal.user.settings_changed'), { variant: 'success' });
        } else return;
    });

    return { form, isPending, handleSubmit };
};

export { useChangeSettingsPresenter };
