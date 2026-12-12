import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";
const features = [
  {
    title: "Student records",
    description: "Keep every student profile in one secure place.",
  },
  
  {
    title: "Courses",
    description: "Create courses and see exactly who is enrolled.",
  },
  {
    title: "Secure login",
    description: "Hashed passwords and protected cookies keep accounts safe.",
  },
  {
    title: "Roles",
    description: "Admins, teachers and students see only what they need.",
  },
];
export default function Features() {
  return (
    <section id="features" className="py-16 scroll-mt-16 sm:py-20">
      <Container>
        <h2 className="text-3xl font-bold text-center text-slate-900 sm:text-4xl">
          Everything your campus needs
        </h2>
        <p className="max-w-2xl mx-auto mt-3 text-center text-slate-600">
          One portal for the whole campus, built to work well on a phone first.
        </p>
        <div className="grid gap-4 mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}