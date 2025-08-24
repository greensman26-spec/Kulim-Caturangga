import Image from "next/image";
import Masonry from "./masonry";

const studentAchievements = [
    { id: "img1", img: "/495813015_986668946976762_4222143695848257986_n.jpg", url: "#", height: 600 },
    { id: "img2", img: "/509440711_1021114976865492_1395313362505363323_n.jpg", url: "#", height: 750 },
    { id: "img3", img: "/511259139_1021124563531200_2787935221768946890_n.jpg", url: "#", height: 500 },
    { id: "img4", img: "/511272143_1021124550197868_8027492455818744234_n.jpg", url: "#", height: 800 },
    { id: "img5", img: "/511973642_1021114973532159_3328379168556712833_n.jpg", url: "#", height: 650 },
    { id: "img6", img: "/526984098_1048758907434432_1397603914432327191_n.jpg", url: "#", height: 700 },
    { id: "img7", img: "/527265717_1048758834101106_1949733212821717076_n.jpg", url: "#", height: 550 },
];

interface StudentsAchievementProps {
    setLightboxOpen: (isOpen: boolean) => void;
}

export default function StudentsAchievement({ setLightboxOpen }: StudentsAchievementProps) {
    return (
        <section id="student-achievements" className="relative py-12 sm:py-20 lg:py-24 bg-background">
            <div className="absolute inset-0 z-0">
                <Image
                  src="https://placehold.co/1920x1080.png"
                  alt="Abstract background"
                  layout="fill"
                  objectFit="cover"
                  className="opacity-10"
                  data-ai-hint="abstract texture"
                />
                <div className="absolute inset-0 bg-background/80"></div>
            </div>
            <div className="relative z-10 container mx-auto px-4">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-baskerville text-foreground">
                        Students' Achievements
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Celebrating the success of our talented chess players in various tournaments.
                    </p>
                </div>
                <Masonry items={studentAchievements} setLightboxOpen={setLightboxOpen} />
            </div>
        </section>
    );
}
