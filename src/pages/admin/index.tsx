import type { GetServerSideProps } from 'next';
import AdminWorkspace from '@/components/admin/AdminWorkspace';
import { loadAdminPageProps, AdminPageProps } from '@/lib/adminPageProps';

export default function AdminDashboardIndex(props: AdminPageProps) {
  return <AdminWorkspace {...props} />;
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  return loadAdminPageProps(context);
};
