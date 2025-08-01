import { withAuth } from "../utils/withAuth";
import Layout from '../components/Layout';
import EditableTable from '../components/EditableTable';

export const getServerSideProps = withAuth(async () => ({ props: {} }));

export default function Orcamentacao() {
  return (
    <Layout>
      <div className="mb-4">
        {/* Filtros de período, tipo, grupo, subgrupo */}
      </div>
      <EditableTable />
    </Layout>
  );
}
