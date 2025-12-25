import { motion } from 'motion/react';
import { 
  FileText, 
  Languages, 
  Printer, 
  Palette, 
  Layers, 
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Globe,
  Layout,
  BookOpen
} from 'lucide-react';

interface LandingPageProps {
  onStartEditing: () => void;
}

export function LandingPage({ onStartEditing }: LandingPageProps) {
  const features = [
    {
      icon: Languages,
      title: 'Multi-Language Support',
      description: 'Full support for RTL languages (Urdu, Arabic) and LTR (English), with dual-language layouts'
    },
    {
      icon: FileText,
      title: 'Professional Templates',
      description: 'Pre-built exam paper templates including MCQs, short questions, and custom layouts'
    },
    {
      icon: Printer,
      title: 'Print-Perfect Output',
      description: 'What you see is exactly what you print - A4 and Letter formats with precise margins'
    },
    {
      icon: Palette,
      title: 'Theme Customization',
      description: 'Light and dark modes with customizable branding, colors, and watermarks'
    },
    {
      icon: Layers,
      title: 'Live Pagination',
      description: 'Real-time page breaks and pagination preview as you type'
    },
    {
      icon: Zap,
      title: 'Instant Updates',
      description: 'All formatting changes apply instantly to your document canvas'
    }
  ];

  const templates = [
    {
      name: 'MCQs with Borders',
      description: 'Multiple choice questions with individual borders',
      preview: 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900'
    },
    {
      name: 'Dual Language',
      description: 'Side-by-side English and Urdu layout',
      preview: 'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900'
    },
    {
      name: 'Clean & Minimal',
      description: 'Simple one-line questions format',
      preview: 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900'
    },
    {
      name: 'Professional Exam',
      description: 'Complete exam paper with headers and footers',
      preview: 'bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900'
    }
  ];

  const benefits = [
    'No installation required - works in your browser',
    'Export to PDF or print directly',
    'Collaborate with team members in real-time',
    'Secure cloud storage for all your documents',
    'Customizable branding for institutions',
    'Advanced formatting and typography controls'
  ];

  return (
    <div className="size-full overflow-y-auto bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl mx-auto relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-6">
            <Sparkles className="size-4" />
            <span className="text-sm font-medium">Professional Document Editor</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Create Perfect Exam Papers
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Design, format, and print professional exam papers and documents with our powerful web-based editor. 
            Support for multiple languages and print-perfect output.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartEditing}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 shadow-lg shadow-blue-500/30 transition-colors"
            >
              Start Creating
              <ArrowRight className="size-5" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-600 dark:hover:border-blue-400 rounded-lg transition-colors"
            >
              View Templates
            </motion.button>
          </div>
        </motion.div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-20 left-10 size-64 bg-blue-500/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [0, -90, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-20 right-10 size-96 bg-purple-500/10 rounded-full blur-3xl"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Powerful features designed for education professionals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all"
              >
                <div className="size-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-4">
                  <feature.icon className="size-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Showcase */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready-to-Use Templates
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Start with professionally designed templates
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.map((template, index) => (
              <motion.div
                key={template.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer group"
              >
                <div className={`h-64 rounded-lg ${template.preview} mb-4 border-2 border-gray-200 dark:border-gray-700 group-hover:border-blue-500 transition-all shadow-lg flex items-center justify-center`}>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <BookOpen className="size-12 text-gray-600 dark:text-gray-300" />
                  </div>
                </div>
                <h3 className="font-semibold mb-1">{template.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{template.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-blue-600 dark:bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Why Choose Our Editor?
              </h2>
              <p className="text-xl mb-8 text-blue-100">
                Built specifically for education professionals who demand perfection in their exam papers and documents.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="size-6 flex-shrink-0 mt-0.5 text-blue-200" />
                    <span className="text-lg">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/3] bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 flex flex-col gap-4">
                <div className="flex gap-2">
                  <div className="size-3 rounded-full bg-red-500" />
                  <div className="size-3 rounded-full bg-yellow-500" />
                  <div className="size-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 flex flex-col gap-3">
                  <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded" />
                  <div className="h-4 bg-gray-100 dark:bg-gray-600 rounded w-3/4" />
                  <div className="h-4 bg-gray-100 dark:bg-gray-600 rounded w-5/6" />
                  <div className="h-4 bg-gray-100 dark:bg-gray-600 rounded w-2/3" />
                  <div className="mt-4 h-32 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Create Perfect Documents?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Join thousands of educators using our platform to create professional exam papers
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartEditing}
            className="px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg text-lg font-semibold shadow-xl shadow-blue-500/30 transition-all"
          >
            Launch Editor Now
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto text-center text-gray-600 dark:text-gray-400">
          <p>© 2025 ExamPaper Pro. Built for education excellence.</p>
        </div>
      </footer>
    </div>
  );
}
