import Container from "./Container";
const year = new Date().getFullYear();
export default function Footer() {
  return (
    <footer id="contact" className="py-8 border-t border-slate-200 bg-slate-50">
      <Container
        className="flex flex-col items-center gap-2 text-sm text-center text-slate-600 sm:flex-row sm:justify-between sm:text-left"
      >
        <p>CampusHub, a Campus Management System</p>
        <p>&copy; {year} All rights reserved</p>
      </Container>
    </footer>
  );
}