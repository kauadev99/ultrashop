"use client";

import { motion } from "framer-motion";

const modules = [
  "auth",
  "users",
  "sellers",
  "products",
  "orders",
  "payments",
  "shipping",
  "reviews",
  "coupons",
  "analytics",
  "disputes",
  "notifications"
];

export default function HomePage() {
  return (
    <main className="min-h-screen px-5 py-10 sm:px-8 md:px-12">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl border border-white/10 bg-gradient-to-br from-ultrashop-card to-black p-8"
        >
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-blue-300">UltraShop Platform</p>
          <h1 className="text-3xl font-semibold leading-tight sm:text-5xl">
            Marketplace futurista, premium e pronto para escalar no Brasil.
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
            Base inicial com Next.js App Router no frontend e NestJS modular no backend,
            seguindo arquitetura profissional para crescimento nacional.
          </p>
        </motion.div>

        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {modules.map((moduleName, idx) => (
            <motion.div
              key={moduleName}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-sm font-medium"
            >
              {moduleName}
            </motion.div>
          ))}
        </section>
      </section>
    </main>
  );
}
