import Image from 'next/image'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="mx-auto max-w-7xl px-4 pt-6 md:px-6 md:pt-8">
      <div className="grid overflow-hidden rounded-xl bg-card md:grid-cols-5">
        <div className="order-2 flex flex-col justify-center gap-5 p-6 md:order-1 md:col-span-2 md:p-12">
          <h1 id="hero-heading" className="text-3xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-4xl">
            Everyday Gym &amp; Fitness Essentials
          </h1>
          <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">
            Quality workout apparel and gear at honest prices
          </p>
          <div>
            <a
              href="#catalog"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
            >
              Shop Now
            </a>
          </div>
        </div>
        <div className="relative order-1 aspect-[16/9] overflow-hidden bg-black md:order-2 md:col-span-3 md:aspect-auto md:min-h-96">
          <Image
            src="/hero-banner.webp"
            alt="Athletes wearing PHAYRON gym compression and activewear"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  )
}
