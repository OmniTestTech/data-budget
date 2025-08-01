import { withAuth } from "../utils/withAuth";
import Layout from '../components/Layout';
import { useState } from 'react';

export const getServerSideProps = withAuth(async () => ({ props: {} }));

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);

  const handleDownload = async () => {
    const res = await fetch('/api/template');
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'template.csv';
    a.click();
  };

  const handleUpload = async () => {
    if (!file) return;
    const form = new FormData();
    form.append('file', file);
    await fetch('/api/upload', { method: 'POST', body: form });
    alert('Upload completo');
  };

  return (
    <Layout>
      <div className="flex flex-col gap-4">
        <button onClick={handleDownload} className="btn">Download Template</button>
        <input type="file" accept=".csv,.xlsx" onChange={e => setFile(e.target.files?.[0] || null)} />
        <button onClick={handleUpload} className="btn" disabled={!file}>Upload Template</button>
      </div>
    </Layout>
  );
}
