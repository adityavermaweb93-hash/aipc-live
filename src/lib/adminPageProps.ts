import type { GetServerSidePropsContext } from 'next';
import { getAdminSession, AdminUserSession } from './session';
import { getConferenceData } from './conferenceStore';
import { getRegistrationsAsync, RegistrationRecord } from './registrationsStore';
import { getQueriesAsync, ContactQueryRecord } from './queriesStore';
import { findNavMatch, checkRoleAccess, normalizeAdminPath } from './adminNav';

export interface AdminPageProps {
  initialData: any;
  initialRegistrations: RegistrationRecord[];
  initialQueries: ContactQueryRecord[];
  currentUser: AdminUserSession;
  currentPath: string;
  accessDenied: boolean;
}

export async function loadAdminPageProps(
  context: GetServerSidePropsContext
): Promise<{ redirect: { destination: string; permanent: boolean } } | { props: AdminPageProps }> {
  const { req, res, resolvedUrl } = context;

  res.setHeader(
    'Cache-Control',
    'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0, s-maxage=0'
  );
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Surrogate-Control', 'no-store');

  const session = await getAdminSession(req, res);
  if (!session.user) {
    return {
      redirect: {
        destination: '/admin/login',
        permanent: false,
      },
    };
  }

  const currentPath = normalizeAdminPath(resolvedUrl || '/admin');
  const navMatch = findNavMatch(currentPath);
  const allowed = checkRoleAccess(session.user.role, navMatch.item.requiredRole);

  const [data, registrations, queries] = await Promise.all([
    getConferenceData(true),
    checkRoleAccess(session.user.role, 'VIEWER') ? getRegistrationsAsync(true) : Promise.resolve([]),
    checkRoleAccess(session.user.role, 'VIEWER') ? getQueriesAsync(true) : Promise.resolve([]),
  ]);

  return {
    props: {
      initialData: data,
      initialRegistrations: registrations,
      initialQueries: queries,
      currentUser: session.user,
      currentPath,
      accessDenied: !allowed,
    },
  };
}
