"use client";

import { motion } from "framer-motion";

const team = [
    {
        name: "Aaqib",
        role: "Marketing",
        color: "bg-blue-100",
    },
    {
        name: "Hamza",
        role: "Operations",
        color: "bg-purple-100",
    },
    {
        name: "Abdul Subbor",
        role: "Finance",
        color: "bg-green-100",
    },
];

export default function Team() {
    return (
        <section id="team" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-black text-gray-900 mb-2">STUDENT-LED. PASSION DRIVEN.</h2>
                    <p className="text-gray-500">Revolutionizing student fashion with affordable, wearable art.</p>
                </div>

                <div className="flex flex-wrap justify-center gap-8">
                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center group"
                        >
                            <div className={`w-40 h-40 mx-auto rounded-full ${member.color} mb-4 flex items-center justify-center text-4xl font-bold text-gray-400 group-hover:scale-110 transition-transform duration-300`}>
                                {member.name[0]}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                            <p className="text-[rgb(var(--accent))] font-medium uppercase text-sm tracking-wider">
                                {member.role}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
