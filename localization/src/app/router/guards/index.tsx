import { Navigate, Outlet } from 'react-router-dom';
import { useLocation } from 'react-router';

import { useTranslation } from 'react-i18next';

import { useEffect } from 'react';

import { EAuthPath, EMainPath } from '@/shared/enum/router';

import { getUserLanguages, useAuthStore } from '@/entities/auth';

const toSelectLanguage = (pathname: string) => {
    return pathname === EAuthPath.SELECT_LANGUAGE ? <Outlet /> : <Navigate to={EAuthPath.SELECT_LANGUAGE} replace />;
};

export const NonAuthGuard = () => {
    const { user } = useAuthStore();
    const userLanguages = getUserLanguages();
    const { pathname } = useLocation();

    if (!user && pathname === EAuthPath.SELECT_LANGUAGE) return <Navigate to={EAuthPath.SIGN_IN} replace />;

    if (user && !userLanguages) return toSelectLanguage(pathname);

    return user ? <Navigate to={EMainPath.MAIN} replace /> : <Outlet />;
};

export const AuthGuard = () => {
    const { user } = useAuthStore();
    const userLanguages = getUserLanguages();
    const { pathname } = useLocation();

    const { i18n } = useTranslation();

    useEffect(() => {
        const lang = (() => {
            if (user?.settings?.interface_language !== undefined) {
                switch (Number(user.settings.interface_language)) {
                    case 0:
                        return 'ru';
                    case 1:
                        return 'en';
                    case 2:
                        return 'it';
                    default:
                        return 'ru';
                }
            }
            return localStorage.getItem('lang') ?? 'ru';
        })();

        i18n.changeLanguage(lang);
    }, [user]);

    if (user && !userLanguages) return toSelectLanguage(pathname);

    return user ? <Outlet /> : <Navigate to={EAuthPath.SIGN_IN} replace />;
};
