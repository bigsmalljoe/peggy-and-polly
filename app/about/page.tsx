import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "About — Peggy & Polly" };

export default function About() {
  return (
    <main className="container-edge py-16 md:py-24">
      <div className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden border border-neutral-200 bg-white/60">
          <Image src="/images/aggie.svg" alt="Aggie — artist and designer" fill />
        </div>
        <div className="md:col-span-7">
          <h1 className="font-display text-4xl md:text-5xl">About Peggy & Polly</h1>
          <p className="prose-p mt-4">
            Peggy & Polly is led by Aggie—an artist who has been drawing and painting since childhood.
            Through years of still‑life lessons, life‑drawing, and experiments in block printing, she
            found a lasting love for watercolour: its delicacy, layering, and quiet charm.
          </p>
          <p className="prose-p mt-4">
            Today, she blends illustration with thoughtful typography to create bespoke stationery that feels personal.
            The artwork across this site was painted in watercolour, her current medium of choice.
          </p>
          <p className="prose-p mt-4">
            Based in Sydney, Peggy & Polly crafts invitations and day‑of pieces for weddings and celebrations around the world.
          </p>
        </div>
      </div>
    </main>
  );
}
