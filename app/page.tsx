import Hero from "@/components/Hero";
import EditorialSection from "@/components/EditorialSection";
import StackedWords from "@/components/StackedWords";
import Testimonial from "@/components/Testimonial";

export default function Page() {
  return (
    <main>
      <Hero />
      <section id="work" className="container-edge mt-24 space-y-24">
        <EditorialSection
          image="/images/invitations.svg"
          heading="Bespoke invitations & day‑of details"
          copy="From save‑the‑dates to menus and place cards, each piece is designed and painted to capture your celebration’s personality."
        />
        <EditorialSection
          flip
          image="/images/watercolour.svg"
          heading="Watercolour artwork, layered with care"
          copy="We specialise in hand‑painted watercolour—soft washes, delicate linework, and thoughtful typography brought together on beautiful stocks."
        />
      </section>

      <section id="process" className="container-edge mt-24">
        <StackedWords words={['we', 'paint', 'with', 'purpose']} />
        <p className="prose-p text-center -mt-6">A slower, kinder process—space to collaborate, refine, and make keepsakes you’ll want to hold onto.</p>
      </section>

      <section className="container-edge mt-24">
        <Testimonial
          quote="The stationery was stunning—elegant, personal, and beautifully crafted."
          author="Client, Sydney"
        />
      </section>

      <section id="enquire" className="container-edge my-24 text-center">
        <h3 className="font-display text-3xl">Ready to begin?</h3>
        <p className="prose-p mt-2">Tell us about your event and vision. We can’t wait to hear from you.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <a className="btn" href="/enquire">Enquire Online</a>
          <a className="btn" href="mailto:hello@peggyandpolly.com">Email Us</a>
        </div>
      </section>
    </main>
  );
}
