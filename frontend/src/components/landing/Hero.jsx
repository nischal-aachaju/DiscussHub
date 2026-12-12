import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";
export default function Hero() {
  return (
    <section id="top" className="bg-linear-to-b from-brand-50 to-white">
      <Container className="py-16 text-center sm:py-24">
        <p
          className="inline-block px-3 py-1 text-sm font-semibold bg-brand-100 text-brand-700"
        >
          Campus Management System
        </p>
        <h1
          className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
        >
          Run your campus from one place
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-lg text-slate-600">
          Manage students, courses and assignments with a fast, secure and easy
          to use portal that works on every screen.
        </p>
        <div className="flex flex-col gap-3 mt-8 sm:flex-row sm:justify-center">
          <Button as={Link} to="/" className="sm:min-w-44">
            Get started
          </Button>
          <Button as="a" href="#features" variant="outline">
            See features 
          </Button>
        </div>
      </Container>
    </section>
  );
}