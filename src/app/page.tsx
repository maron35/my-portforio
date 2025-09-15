"use client"; // アニメーションにはClient Componentにする必要があります

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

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
        staggerChildren: 0.2, // 子要素を0.2秒ずつ遅延させて表示
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div>
      {/* Hero Section */}
      <motion.section
        className="text-center py-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
          Hello, I&apos;m <span className="text-cyan-400">Jane Doe</span>.
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          I&apos;m a frontend developer passionate about creating modern and interactive web applications.
        </p>
      </motion.section>

      {/* Works Section */}
      <section id="works" className="py-20">
        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }} // 画面内に入ったら表示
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
                <div className="group block overflow-hidden rounded-lg border border-gray-700">
                  <Image
                    src={work.imageUrl}
                    alt={work.title}
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="p-6 bg-gray-800">
                    <h3 className="text-2xl font-bold mb-2">{work.title}</h3>
                    <p className="text-gray-400">{work.description}</p>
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