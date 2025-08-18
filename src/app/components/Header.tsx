import { useRouter } from 'next/navigation';

export default function Header({ label }: { label: string }) {
  const links = [
    { name: 'Usuários', href: '/' },
    { name: 'Tarefas', href: '/pages' },
  ];

  const router = useRouter();

  const goToPage = ({ href }: { href: string }) => {
    router.push(href);
  };


  return (
    <header className="bg-gray-100 py-6 w-full mb-5 gap-2 flex flex-col items-center">
      <h1 className="text-3xl font-extrabold text-center">  {label} </h1>

      <div className="space-x-4 flex flex-row justify-center items-center gap-1.5">
        {links.map(({ name, href }) => (
          <div key={name} onClick={() => goToPage({ href })} className="cursor-pointer inline-block group relative text-gray-700 hover:text-gray-900">
            <span>{name}</span>
            <span className="absolute left-0 -bottom-0.5 h-0.5 bg-gray-900 w-0 group-hover:w-full transition-all duration-300"></span>
          </div>
        ))}
      </div>
    </header>
  );
}


{/* <Link key={name} href={href}>
            <div className="inline-block group relative text-gray-700 hover:text-gray-900 cursor-pointer">
              <span>{name}</span>
              <span className="absolute left-0 -bottom-0.5 h-0.5 bg-gray-900 w-0 group-hover:w-full transition-all duration-300"></span>
            </div>
          </Link> */}


