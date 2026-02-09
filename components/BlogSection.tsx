import Image from 'next/image';

export default function BlogSection() {
  const blogPosts = [
    {
      title: 'Você sabe como passar suas roupas de forma correta?',
      date: '9 de novembro de 2021',
      excerpt: 'Você sabe como passar roupa da forma certa? Não se preocupe, a gente te ensina ...',
      image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800&h=600&fit=crop',
      link: '#'
    },
    {
      title: 'Como cuidar de suas roupas',
      date: '9 de novembro de 2021',
      excerpt: 'Você já notou que as etiquetas de suas roupas têm uma série de símbolos? E ...',
      image: 'https://images.unsplash.com/photo-1489274495757-95c7c837b101?w=800&h=600&fit=crop',
      link: '#'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Acompanhe o <span className="text-green-600">NatuBlog</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Aqui você encontra dicas de limpeza, organização e como aproveitar melhor os nossos produtos.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {blogPosts.map((post, index) => (
            <article key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-64 bg-gray-200">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800 hover:text-green-600 transition-colors">
                  <a href={post.link}>{post.title}</a>
                </h3>
                <p className="text-sm text-gray-500 mb-3">{post.date}</p>
                <p className="text-gray-600 leading-relaxed">{post.excerpt}</p>
                <a 
                  href={post.link}
                  className="inline-block mt-4 text-green-600 font-semibold hover:text-green-700 transition-colors"
                >
                  Ler mais →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
