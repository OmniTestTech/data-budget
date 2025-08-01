import { withAuth } from "../utils/withAuth";
import Layout from '../components/Layout';
import CardMetrics from '../components/CardMetrics';
import ChartDRE from '../components/ChartDRE';

export const getServerSideProps = withAuth(async () => ({ props: {} }));

export default function Dashboard() {
  return (
    <Layout>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <CardMetrics title="Realizado" value={0} />
        <CardMetrics title="EAC" value={0} />
        <CardMetrics title="ETC" value={0} />
      </div>
      <ChartDRE />
    </Layout>
  );
}
