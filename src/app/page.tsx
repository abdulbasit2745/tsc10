// app/page2.tsx
import Image from 'next/image';

export default function HomePage2() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-md py-4 px-8">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold text-indigo-700">The Daily Read</h1>
          
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto p-8 grid md:grid-cols-3 gap-12 mt-8">
        {/* Main Article Content */}
        <article className="md:col-span-2 bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            Exploring the Wonders of the Digital Age
          </h2>
          <p className="text-gray-600 text-sm mb-6">Published on October 26, 2023 by John Doe</p>

          <div className="relative w-full h-80 mb-8 rounded-lg overflow-hidden">
            <Image
              src="/aqq.jpg" // Add a relevant image for the article
              alt="Digital wonders"
              layout="fill"
              objectFit="cover"
            />
          </div>

          <p className="text-lg leading-relaxed mb-6">
            In an era defined by rapid technological advancements, the digital age continues to reshape our lives in profound ways. From artificial intelligence to virtual reality, the boundaries of what's possible are constantly being pushed. We're witnessing a transformation that impacts every facet of society, from how we work and communicate to how we learn and entertain ourselves.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            The implications are vast and varied. On one hand, there's unprecedented access to information and global connectivity, fostering innovation and collaboration on a scale never before imagined. On the other, challenges like data privacy, digital divide, and the ethical considerations of AI demand our careful attention and thoughtful solutions.
          </p>
          <div className="relative w-full h-64 mb-8 rounded-lg overflow-hidden">
            <Image
              src="/ppp.jpg" // Another image for the article
              alt="Tech Innovation"
              layout="fill"
              objectFit="cover"
            />
          </div>
          <p className="text-lg leading-relaxed">
            As we navigate this exciting new landscape, understanding the underlying principles and potential pitfalls becomes paramount. This article aims to delve deeper into these fascinating developments, offering insights and perspectives on how we can harness the power of technology for a better future.
          </p>
        </article>

        {/* Sidebar */}
        <aside className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">Recent Posts</h3>
          <ul className="space-y-4">
            <li><a href="#" className="text-blue-600 hover:underline text-lg">The Future of AI in Healthcare</a></li>
            <li><a href="#" className="text-blue-600 hover:underline text-lg">Cybersecurity Best Practices</a></li>
            <li><a href="#" className="text-blue-600 hover:underline text-lg">Blockchain Explained Simply</a></li>
            <li><a href="#" className="text-blue-600 hover:underline text-lg">Sustainable Tech Solutions</a></li>
          </ul>
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Categories</h3>
            <div className="flex flex-wrap gap-2">
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">Technology</span>
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">Innovation</span>
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">Future</span>
            </div>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-6 mt-12">
        <div className="container mx-auto text-center">
          <p>&copy; {new Date().getFullYear()} The Daily Read. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}