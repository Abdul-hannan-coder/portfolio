import Image from "next/image";

interface Testimonial {
  name: string;
  role: string;
  image: string;
  text: string;
}

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section>
      <h2 className="mb-6 text-xl font-bold">Client feedback</h2>
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        {testimonials.map(({ name, role, image, text }) => (
          <figure key={name} className="flex flex-col gap-4 border-t border-border pt-5">
            <blockquote className="text-[15px] leading-relaxed text-stone-300">“{text}”</blockquote>
            <figcaption className="mt-auto flex items-center gap-3">
              <Image
                src={image}
                alt=""
                width={40}
                height={40}
                className="size-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium">{name}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">{role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
