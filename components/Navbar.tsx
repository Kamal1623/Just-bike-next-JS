'use client';
import Link from 'next/link';
export default function Navbar() {
  return (
    <header className="sticky top-0 bg-dark p-4 flex justify-between">
      <Link href="/" className="text-primary font-bold">JUS' BIKES</Link>
      <a href="tel:09841576000" className="bg-primary px-4 py-2 rounded">Call</a>
    </header>
  );
}