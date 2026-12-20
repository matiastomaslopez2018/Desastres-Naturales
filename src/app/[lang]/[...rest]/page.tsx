import { notFound } from 'next/navigation';

/** Cualquier dirección que no sea de una sección: muestra la página 404 del sitio (app/[lang]/not-found.tsx). */
export default function CatchAll() {
  notFound();
}
