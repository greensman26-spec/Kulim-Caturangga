
"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import TiltedCard from '../tilted-card';
import RotatingButton from '../ui/rotating-button';

const teamMember = {
    name: 'KANES GOVINDASAMY',
    title: 'Grandmaster & Head Coach',
    bio: [
        'With over 20 years of competitive experience and a peak FIDE rating of 2710, Kanes Govindasamy is the strategic mind behind Kulim Caturangga. He achieved the Grandmaster title at the age of 22 and has competed in numerous world-class tournaments.',
        'Kanes is a passionate educator who has coached three national youth champions and excels at demystifying complex chess concepts. His philosophy revolves around building a strong strategic foundation and fostering a deep love for the game.'
    ],
    image: '/526984098_1048758907434432_1397603914432327191_n.jpg',
    contact: {
        email: 'mailto:kanes.govindasamy@kulimcaturangga.app',
        whatsapp: 'https://wa.me/60123456789' // Replace with actual WhatsApp link
    }
  };

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.586-1.456l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01s-.52.074-.792.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
)

export default function Team() {
  return (
    <motion.section 
      className="py-12 sm:py-20 lg:py-24 bg-gradient-to-r from-gray-200 to-white dark:from-gray-900 dark:to-gray-800 overflow-hidden"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container mx-auto px-4">
        <motion.div variants={itemVariants} className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground font-baskerville">
            Meet Our Head Instructor
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The driving force behind our students' success.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center max-w-6xl mx-auto"
          variants={itemVariants}
        >
          <div className="lg:col-span-2">
            <TiltedCard
              imageSrc={teamMember.image}
              altText={teamMember.name}
              captionText={`${teamMember.name} - ${teamMember.title}`}
              containerHeight="500px"
              imageWidth="100%"
              imageHeight="100%"
              showTooltip={false}
            />
          </div>

          <div className="lg:col-span-3">
            <motion.div variants={itemVariants}>
              <h3 className="font-baskerville text-3xl lg:text-4xl font-normal text-foreground uppercase">{teamMember.name}</h3>
              <p className="text-primary font-semibold text-xl mt-1">{teamMember.title}</p>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-6 space-y-4">
              {teamMember.bio.map((paragraph, index) => (
                  <p key={index} className="text-muted-foreground text-lg leading-relaxed">{paragraph}</p>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="mt-8">
              <h4 className="font-baskerville text-2xl font-semibold text-foreground mb-4">Contact Me</h4>
               <div className="flex gap-4">
                 <RotatingButton
                    href={teamMember.contact.email}
                    bgColor="hsl(var(--primary))"
                    textColor="hsl(var(--primary-foreground))"
                    icon={<Mail className="h-5 w-5" />}
                  >
                    Email
                  </RotatingButton>
                  <RotatingButton
                    href={teamMember.contact.whatsapp}
                    className="bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                    textColor="white"
                    icon={<WhatsAppIcon className="h-5 w-5" />}
                  >
                    WhatsApp
                  </RotatingButton>
               </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
