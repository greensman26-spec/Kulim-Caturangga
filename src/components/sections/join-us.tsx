
"use client"
import * as React from "react"
import { cn } from "@/lib/utils";
import Autoplay from "embla-carousel-autoplay"
import {
  IconAward,
  IconGlobe,
  IconClock,
  IconTrophy,
  IconChartBar,
  IconSparkles,
  IconMapPin,
  IconUsersGroup,
} from "@tabler/icons-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const features = [
    {
        icon: <IconAward className="w-10 h-10 text-white" />,
        title: "Experienced Coach",
        description: "10+ years of coaching experience, having trained state and national players.",
    },
    {
        icon: <IconGlobe className="w-10 h-10 text-white" />,
        title: "International Syllabus",
        description: "Lessons are based on FIDE standards, providing suitable preparation for tournaments.",
    },
    {
        icon: <IconClock className="w-10 h-10 text-white" />,
        title: "Flexible Schedule",
        description: "Home classes available with options for 1-on-1 or small group sessions.",
    },
    {
        icon: <IconTrophy className="w-10 h-10 text-white" />,
        title: "Tournament Preparation",
        description: "Specialized training for MSSM, MSSD, and FIDE tournaments, focusing on key areas.",
    },
    {
        icon: <IconChartBar className="w-10 h-10 text-white" />,
        title: "Progress Tracking",
        description: "Free weekly online tournaments and easy progress monitoring for parents.",
    },
    {
        icon: <IconSparkles className="w-10 h-10 text-white" />,
        title: "Fun & Effective",
        description: "Interactive and engaging lessons that make learning enjoyable and effective.",
    },
    {
        icon: <IconMapPin className="w-10 h-10 text-white" />,
        title: "Location & Availability",
        description: "Limited slots available in Kuantan for students aged 7 and above.",
    },
    {
        icon: <IconUsersGroup className="w-10 h-10 text-white" />,
        title: "Community",
        description: "Join a thriving community of chess lovers and grow together.",
    },
];

const cardColors = ["#1c87d3", "#1b85d1", "#197ecb", "#1b84d0", "#1a81ce"];

export default function JoinUs() {
    const plugin = React.useRef(
        Autoplay({ delay: 2000, stopOnInteraction: true })
    )

    return (
        <section 
            className="py-12 sm:py-20 lg:py-24 bg-gradient-to-r from-gray-200 to-white dark:from-gray-900 dark:to-gray-800"
        >
            <div className="container mx-auto px-4">
                 <div className="text-center space-y-4 mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold font-baskerville text-foreground">
                        Why Join Us?
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Discover the advantages of learning chess with our proven methods and experienced coaches.
                    </p>
                </div>
                <Carousel
                    plugins={[plugin.current]}
                    className="w-full max-w-6xl mx-auto"
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.reset}
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                >
                    <CarouselContent className="-ml-4">
                        {features.map((feature, index) => (
                            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                                <div className="p-1 h-full">
                                    <Card 
                                        className="h-full group text-primary-foreground transition-colors duration-300"
                                        style={{ backgroundColor: cardColors[index % cardColors.length] }}
                                    >
                                        <CardContent className="flex flex-col items-center text-center gap-4 p-6 aspect-square justify-center">
                                            <div 
                                                className="p-4 rounded-full group-hover:scale-110 transition-transform duration-300"
                                                style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)'}}
                                            >
                                                {feature.icon}
                                            </div>
                                            <h3 className="text-xl font-bold font-baskerville">{feature.title}</h3>
                                            <p className="text-primary-foreground/80 text-base">
                                                {feature.description}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden md:flex"/>
                    <CarouselNext className="hidden md:flex"/>
                </Carousel>
            </div>
        </section>
    );
}
