import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <Container>
        <div className="py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} CollegeHub.
          All rights reserved.
        </div>
      </Container>
    </footer>
  );
}