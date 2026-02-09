import { cn } from '@/lib/utils';
import { Marquee } from '@/components/ui/marquee';

const reviews = [
  {
    name: 'Maria Silva',
    username: '@mariasilva',
    body: 'Os produtos da NatuClean são incríveis! Minhas roupas ficam limpas e com um cheiro maravilhoso. Super recomendo!',
    img: 'https://avatar.vercel.sh/maria',
  },
  {
    name: 'João Santos',
    username: '@joaosantos',
    body: 'Qualidade excepcional! Uso os produtos há meses e não troco por nada. Minha família toda adora.',
    img: 'https://avatar.vercel.sh/joao',
  },
  {
    name: 'Ana Costa',
    username: '@anacosta',
    body: 'Produtos naturais que realmente funcionam! Minha pele sensível agradece. Melhor compra que fiz!',
    img: 'https://avatar.vercel.sh/ana',
  },
  {
    name: 'Pedro Oliveira',
    username: '@pedrooliveira',
    body: 'Excelente custo-benefício! Os produtos duram bastante e a qualidade é superior. Muito satisfeito!',
    img: 'https://avatar.vercel.sh/pedro',
  },
  {
    name: 'Carla Mendes',
    username: '@carlamendes',
    body: 'Simplesmente perfeito! Minhas roupas ficam impecáveis e o aroma é suave. Não vivo sem!',
    img: 'https://avatar.vercel.sh/carla',
  },
  {
    name: 'Roberto Lima',
    username: '@robertolima',
    body: 'Produtos de alta qualidade! Notei a diferença desde a primeira lavagem. Vale cada centavo!',
    img: 'https://avatar.vercel.sh/roberto',
  },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string;
  name: string;
  username: string;
  body: string;
}) => {
  return (
    <figure
      className={cn(
        'relative w-80 cursor-pointer overflow-hidden rounded-xl border p-4',
        'border-gray-950/10 bg-white hover:bg-gray-50',
        'dark:border-gray-50/10 dark:bg-gray-50/10 dark:hover:bg-gray-50/15'
      )}
    >
      <div className='flex flex-row items-center gap-2'>
        <img className='rounded-full' width='32' height='32' alt='' src={img} />
        <div className='flex flex-col'>
          <figcaption className='text-sm font-medium dark:text-white'>
            {name}
          </figcaption>
          <p className='text-xs font-medium text-gray-500 dark:text-white/40'>{username}</p>
        </div>
      </div>
      <blockquote className='mt-2 text-sm text-gray-700'>{body}</blockquote>
    </figure>
  );
};

const TestimonialsSection = () => {
  return (
    <section className='py-16 px-4 bg-white'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-12'>
          <h2 className='text-4xl font-bold mb-4'>
            O que nossos <span className='text-green-600'>clientes</span> falam de nós
          </h2>
          <p className='text-gray-600 max-w-2xl mx-auto'>
            Veja o que nossos clientes satisfeitos têm a dizer sobre nossos produtos
          </p>
        </div>

        <div className='relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-neutral-50 py-20 md:shadow-xl'>
          <Marquee pauseOnHover className='[--duration:20s]'>
            {firstRow.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className='[--duration:20s]'>
            {secondRow.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
          </Marquee>
          <div className='pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white dark:from-background'></div>
          <div className='pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white dark:from-background'></div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
