"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";

// サンプルの作品データ
const works = [
  {
    id: 1,
    title: "E-commerce Site",
    description: "A full-stack e-commerce website.",
    imageUrl: "/images/work1.jpg", // public/images/work1.jpg に画像を配置
    slug: "ecommerce-site",
  },
  {
    id: 2,
    title: "Corporate Website",
    description: "A modern corporate website.",
    imageUrl: "/images/work2.jpg", // public/images/work2.jpg に画像を配置
    slug: "corporate-website",
  },
];

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div>
      {/* --- 新しいヒーローセクション --- */}
      <motion.section
        className="flex min-h-[70vh] flex-col items-center justify-center text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="absolute inset-0 -z-10 h-full w-full bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Crafting Digital Experiences
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
          Hello, I&apos;m Jane Doe. A frontend developer passionate about creating modern and interactive web applications.
        </p>
        <motion.a
            href="#works"
            className="flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-bold text-gray-900 transition-transform hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            View My Work <FaArrowRight />
        </motion.a>
      </motion.section>

      {/* --- 新しい作品セクション --- */}
      <section id="works" className="py-20">
        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          My Works
        </motion.h2>
        <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {works.map((work) => (
            <motion.div key={work.id} variants={itemVariants}>
              <Link href={`/works/${work.slug}`}>
                <div className="group relative block overflow-hidden rounded-lg border border-gray-700 transition-all duration-300 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-400/10">
                  <Image
                    src={work.imageUrl}
                    alt={work.title}
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* ホバー時に表示されるオーバーレイ */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 transition-transform duration-500 group-hover:-translate-y-2">
                    <h3 className="text-2xl font-bold text-white mb-1">{work.title}</h3>
                    <p className="text-gray-300 opacity-0 transition-opacity duration-500 group-hover:opacity-100">{work.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}