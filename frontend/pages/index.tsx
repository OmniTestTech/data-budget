import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">Data Budget</h1>
      <p className="mt-4">Ferramenta de planejamento financeiro e orçamentário.</p>
      <div className="mt-6 space-x-4">
        <Link href="/dashboard"><a className="btn">Dashboard</a></Link>
        <Link href="/orcamentacao"><a className="btn">Orçamentação</a></Link>
        <Link href="/upload"><a className="btn">Upload de Realizados</a></Link>
      </div>
    </div>
);
}
