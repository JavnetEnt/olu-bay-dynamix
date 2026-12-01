import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Factory, ArrowRight } from 'lucide-react';
import BlockMachineAnimation from '../components/BlockMachineAnimation';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' }
  }
};

export default function Home() {
  return (
    <div>
      {/* Animated Hero Section */}
      <section className="bg-slate-900 text-white py-16 md:py-20 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              variants={itemVariants}
              className="inline-block bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold px-3 py-1 rounded-full mb-4"
            >
              HEADQUARTERED IN ABUJA • INTERSTATE DEPLOYMENT
            </motion.span>

            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl font-extrabold leading-tight mb-6"
            >
              High-Output Block Molding Machines Deployed Straight to Your Site.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-slate-300 text-lg mb-8"
            >
              Stop losing money to transit breakage and costly interstate block haulage. Olu Bay Dynamix dispatches heavy-duty machines and experienced operators from Abuja to construction sites across Nigeria.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/book"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3.5 rounded-md flex items-center gap-2 transition"
              >
                Book a Machine Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/fleet"
                className="border border-slate-600 hover:border-amber-400 text-white font-semibold px-6 py-3.5 rounded-md transition"
              >
                Explore Fleet
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: Animated Block Machine */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <BlockMachineAnimation />
          </motion.div>
        </div>
      </section>

      {/* Scroll-Revealed Benefits Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-3 gap-6"
        >
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-slate-50 border border-slate-200 p-6 rounded-xl"
          >
            <Truck className="w-8 h-8 text-amber-600 mb-3" />
            <h3 className="font-bold text-lg text-slate-900 mb-2">Zero Transit Breakage</h3>
            <p className="text-sm text-slate-600">
              Molding blocks directly at your project site avoids road shock and breakage during interstate transport.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-slate-50 border border-slate-200 p-6 rounded-xl"
          >
            <Factory className="w-8 h-8 text-amber-600 mb-3" />
            <h3 className="font-bold text-lg text-slate-900 mb-2">Abuja Central Dispatch</h3>
            <p className="text-sm text-slate-600">
              Positioned in Abuja for rapid mobilization into FCT districts, Nasarawa, Niger, Kaduna, Kogi, and beyond.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-slate-50 border border-slate-200 p-6 rounded-xl"
          >
            <ShieldCheck className="w-8 h-8 text-amber-600 mb-3" />
            <h3 className="font-bold text-lg text-slate-900 mb-2">Operator & Setup Support</h3>
            <p className="text-sm text-slate-600">
              Reliable mechanical setup and operator guidance so your site team hits daily production targets smoothly.
            </p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}