import { SERVICES } from "@/data/securenode";
import { MaterButton } from "@/components/MaterButton";
import Link from "next/link";
import Image from "next/image";

export default function ServicesPage() {
  return (
    <div data-background="light" className="pt-16 pb-24">
      <div className="container-mater">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#48798c]">
            OUR SERVICES
          </p>
          <h1
            data-anim="title"
            className="font-display text-5xl font-extrabold leading-[1.04] tracking-[-0.035em] text-black sm:text-6xl"
          >
            Cybersecurity designed to protect &amp; scale your business.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#405c66]">
            From offensive Penetration Testing and Cloud Hardening to 24/7
            Threat Monitoring and Compliance Consulting.
          </p>
        </div>

        <div
          data-anim="up"
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((svc) => (
              <Link
                key={svc.id}
                href={`/services/${svc.id}`}
                className="anim-up-item cursor-area cursor-arrow group flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#d9d3c6] bg-[#f8f9f5] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00364b] hover:bg-white hover:shadow-xl"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden rounded-[18px] bg-[#06171d]">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2 pt-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#48798c]">
                      {svc.tag}
                    </span>
                    <h2 className="font-display mt-2 text-2xl font-bold text-[#06171d]">
                      {svc.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#405c66]">
                      {svc.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#e0e0d7] px-2 pt-4 text-xs font-semibold text-[#00364b]">
                  <span className="text-[#48798c]">
                    {svc.industries.slice(0, 3).join(" • ")}
                  </span>
                  <span className="transition-transform group-hover:translate-x-1">
                    Know More →
                  </span>
                </div>
              </Link>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <MaterButton
            href="/contact"
            label="Request a Custom Security Audit"
            variant="teal"
            cursorType="cursor-arrow"
          />
        </div>
      </div>
    </div>
  );
}
