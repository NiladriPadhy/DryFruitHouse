import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

interface InquiryCTAProps {
  title?: string;
  text?: string;
}

/** Full-width inquiry call-to-action band. */
export function InquiryCTA({
  title = 'Have a question or a gifting idea?',
  text = 'From bulk and corporate orders to bespoke festive hampers, our team is ready to help. Reach out and we’ll craft the perfect selection for you.',
}: InquiryCTAProps) {
  return (
    <section className="bg-espresso text-cream">
      <Container className="py-20">
        <RevealOnScroll>
          <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl text-cream sm:text-4xl">{title}</h2>
              <p className="mt-4 text-cream/80">{text}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button href="/contact" variant="secondary" size="lg">
                Send an Enquiry
              </Button>
              <Button
                href="/corporate-gifting"
                variant="outline"
                size="lg"
                className="border-cream/40 text-cream hover:border-cream hover:bg-cream/10"
              >
                Corporate Gifting
              </Button>
            </div>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
