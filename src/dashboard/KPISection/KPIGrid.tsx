import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, FileText, ShieldAlert, Activity, Database } from 'lucide-react';
import { useKPIData } from './useKPIData';
import { KPICard } from './KPICard';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export const KPIGrid: React.FC = () => {
  const { kpis } = useKPIData();

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 w-full"
    >
      <motion.div variants={itemVariants}>
        <KPICard metric={kpis.totalAssets} icon={<Cpu className="w-5 h-5" />} glowColor="cyan" />
      </motion.div>
      <motion.div variants={itemVariants}>
        <KPICard metric={kpis.activeWorkOrders} icon={<FileText className="w-5 h-5" />} glowColor="purple" />
      </motion.div>
      <motion.div variants={itemVariants}>
        <KPICard metric={kpis.complianceScore} icon={<ShieldAlert className="w-5 h-5" />} glowColor="emerald" />
      </motion.div>
      <motion.div variants={itemVariants}>
        <KPICard metric={kpis.criticalAlerts} icon={<Activity className="w-5 h-5" />} glowColor="rose" />
      </motion.div>
      <motion.div variants={itemVariants}>
        <KPICard metric={kpis.knowledgeCoverage} icon={<Database className="w-5 h-5" />} glowColor="cyan" />
      </motion.div>
    </motion.div>
  );
};