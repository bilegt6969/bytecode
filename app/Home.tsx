import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Code2, Palette, Cpu, Database, Terminal, Layers } from 'lucide-react';

function Home() {
  const courses = [
    {
      name: 'HTML',
      icon: <Code2 size={32} />,
      color: 'from-orange-400 to-red-500',
      description: 'Build the structure of the web',
      href: 'cources/html/html-introduction',
    },
    {
      name: 'CSS',
      icon: <Palette size={32} />,
      color: 'from-blue-400 to-purple-500',
      description: 'Style your web pages beautifully',
      href: 'cources/css/css-syntax',
    },
    {
      name: 'JavaScript',
      icon: <Terminal size={32} />,
      color: 'from-yellow-400 to-orange-500',
      description: 'Add interactivity to your sites',
      href: 'cources/javascript/js-introduction',
    },
    {
      name: 'Python',
      icon: <Cpu size={32} />,
      color: 'from-green-400 to-teal-500',
      description: 'Build AI and data applications',
      href: 'cources/python/python-home',
    },
    {
      name: 'C++',
      icon: <Layers size={32} />,
      color: 'from-purple-400 to-pink-500',
      description: 'High-performance systems programming',
      href: 'cources/cpp/cpp-home',
    },
    {
      name: 'C#',
      icon: <Database size={32} />,
      color: 'from-indigo-400 to-blue-500',
      description: 'Build Windows and enterprise apps',
      href: 'cources/csharp/csharp-home',
    },
  ];

  const features = [
    {
      title: 'Interactive Learning',
      description: 'Hands-on coding exercises with instant feedback',
      icon: <Code2 size={24} />,
    },
    {
      title: 'Skill Trees',
      description: 'Visual learning paths with gamified progress',
      icon: <Layers size={24} />,
    },
    {
      title: 'Real Projects',
      description: 'Build portfolio-worthy applications',
      icon: <Terminal size={24} />,
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-8 pt-20">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
              Learn to Code,
              <span className="text-blue-600 dark:text-blue-400">
                {' '}Build the Future
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Монгол хүсэл эрмэлзлийг цогцлоох платформ. Master programming with interactive lessons and real projects.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => (window.location.href = 'learn')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-xl font-semibold text-lg shadow-lg transition-all duration-200"
            >
              Start Learning Free
              <ChevronRight className="inline ml-2" size={20} />
            </motion.button>
          </motion.div>

          {/* Course Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {courses.map((course, index) => (
              <motion.div
                key={course.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
                onClick={() => (window.location.href = course.href)}
                className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-8 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-white mb-6 shadow-sm`}>
                  {course.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{course.name}</h3>
                <p className="text-gray-600 dark:text-gray-400">{course.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-8 bg-gray-50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
              Why Choose Bytecode?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Learn by doing with our interactive, project-based approach
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center text-white mb-6 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-blue-600 rounded-2xl p-12 text-center shadow-lg"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of learners mastering programming skills with Bytecode
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => (window.location.href = 'learn')}
              className="bg-white hover:bg-gray-100 text-blue-600 px-10 py-5 rounded-xl font-semibold text-lg shadow-md transition-all duration-200"
            >
              Get Started Now
              <ChevronRight className="inline ml-2" size={20} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-gray-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto text-center">
          <blockquote className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400 mb-6 italic">
            &ldquo;Боловсрол ашигтай байхын өмнө. Оюутнууд бүхнээс өмнө.&rdquo;
          </blockquote>
          <p className="text-gray-600 dark:text-gray-400">Монголдоо хайртайгаар бүтээв.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
