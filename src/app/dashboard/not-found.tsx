import Link from 'next/link';

export default function DashboardNotFound() {
  return (
    <div className='flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center'>
      <h1 className='text-2xl font-bold'>Cette page n&apos;est plus disponible</h1>
      <Link href='/dashboard/courtiers' className='btn-primary'>Voir le comparatif</Link>
    </div>
  );
}
