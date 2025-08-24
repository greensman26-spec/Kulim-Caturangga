
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const classes = [
  {
    title: "Beginner's Gambit",
    price: 'RM49',
    description: 'Master the fundamentals, from piece movement to basic checkmates.',
    features: ['Core rules & objectives', 'Opening principles', 'Basic tactics & checkmates', '4-week course'],
  },
  {
    title: 'Intermediate Tactics',
    price: 'RM79',
    description: 'Dive deep into tactical motifs and complex combinations.',
    features: ['Forks, pins, and skewers', 'Positional strategy', 'Endgame techniques', '6-week course'],
  },
  {
    title: 'Advanced Endgame Mastery',
    price: 'RM99',
    description: 'Perfect your endgame play to convert advantages into wins.',
    features: ['Rook and pawn endgames', 'Minor piece endgames', 'Prophylactic thinking', '8-week intensive'],
  },
];

export default function Classes() {
  return (
    <section 
        className="py-12 sm:py-20 lg:py-24 text-white"
        style={{
            background: 'linear-gradient(to right, #1c87d3, #1b85d1, #197ecb, #1b84d0, #1a81ce)'
        }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-baskerville text-white">
            Our Classes
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Find the perfect course to match your skill level and ambition.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {classes.map((course, index) => (
            <Card key={index} className="flex flex-col shadow-lg hover:border-primary transition-all duration-300 bg-card text-card-foreground">
              <CardHeader>
                <CardTitle className="font-baskerville">{course.title}</CardTitle>
                <CardDescription className="text-base">{course.description}</CardDescription>
                <div className="pt-4">
                  <span className="text-4xl font-bold">{course.price}</span>
                  <span className="text-sm text-muted-foreground"> / course</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {course.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary" />
                      <span className="text-muted-foreground text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg">Sign Up Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
