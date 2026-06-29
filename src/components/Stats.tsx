import React from 'react';
import { Users, ShieldAlert, Award, Calendar, GraduationCap, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

export default function Stats() {
  const stats = [
    {
      id: 'siswa',
      value: '850+',
      label: 'Siswa Aktif',
      description: 'TK, SD, SMP, & SMA',
      icon: GraduationCap,
      color: 'text-blue-500 bg-blue-50',
    },
    {
      id: 'guru',
      value: '65',
      label: 'Guru & Staf',
      description: 'Lulusan Dalam & Luar Negeri',
      icon: Users,
      color: 'text-amber-500 bg-amber-50',
    },
    {
      id: 'prestasi',
      value: '120+',
      label: 'Prestasi',
      description: 'Tingkat Kota, Provinsi & Nasional',
      icon: Award,
      color: 'text-emerald-500 bg-emerald-50',
    },
    {
      id: 'pengalaman',
      value: '18',
      label: 'Tahun Pengalaman',
      description: 'Membina & Mendidik Generasi',
      icon: Calendar,
      color: 'text-indigo-500 bg-indigo-50',
    },
  ];

  return (
    <div className="relative -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left space-y-3 sm:space-y-0 sm:space-x-4 p-2 rounded-xl hover:bg-slate-50 transition-colors duration-200"
            >
              <div className={`p-3.5 rounded-xl ${stat.color} flex-shrink-0 shadow-sm`}>
                <Icon className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-none">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-800 mt-1">
                  {stat.label}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 font-medium leading-tight">
                  {stat.description}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
