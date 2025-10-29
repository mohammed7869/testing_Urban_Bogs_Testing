"use client";

import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

const services = [
  {
    title: "Emergency Dentistry",
    image: "/Images/services/emergency-dentistry.webp",
    link: "/services/emergency-dentistry-bayonne-nj",
  },
  {
    title: "Root Canal",
    image: "/Images/services/root-canal.webp",
    link: "/services/root-canal-treatment-bayonne-nj",
  },
  {
    title: "Oral Surgery",
    image: "/Images/services/oral-surgery.webp",
    link: "/services/oral-surgery-bayonne-nj",
  },
  {
    title: "Cosmetic Dentistry",
    image: "/Images/services/cosmetic-dentistry.webp",
    link: "/services/cosmetic-dentistry-bayonne-nj",
  },
  {
    title: "Dental Fillings",
    image: "/Images/services/dental-fillings.webp",
    link: "/services/dental-fillings-bayonne-nj",
  },
  {
    title: "Dental Implants",
    image: "/Images/services/dental-implants.webp",
    link: "/services/dental-implants-bayonne-nj",
  },
  {
    title: "Orthodontics",
    image: "/Images/services/orthodontics.webp",
    link: "/services/orthodontics-bayonne-nj",
  },
  {
    title: "Crowns and Bridges",
    image: "/Images/services/crown-bridge.webp",
    link: "/services/crowns-and-bridges-bayonne-nj",
  },
  {
    title: "Dental Emergencies",
    image: "/Images/services/emergency-dentistry.webp",
    link: "/services/dental-emergencies-bayonne-nj",
  },
  {
    title: "Tooth Extraction",
    image: "/Images/services/tooth-extraction (1).webp",
    link: "/services/tooth-extraction-bayonne-nj",
  },
  {
    title: "Whitening & Veneers",
    image: "/Images/Whitening Veneers.webp",
    link: "/services/teeth-whitening-and-veneers-bayonne-nj",
  },
  {
    title: "Invisalign",
    image: "/Images/services/invisalign.webp",
    link: "/services/invisalign-clear-aligners-bayonne-nj",
  },
  {
    title: "Kids & Children Dentistry",
    image: "/Images/services/kids-dentistry.webp",
    link: "/services/kids-and-children-dentistry-bayonne-nj",
  },
  {
    title: "Permanent Teeth Replacement",
    image: "/Images/services/permanent-teeth-replacement.webp",
    link: "/services/permanent-teeth-replacement-bayonne-nj",
  },
  {
    title: "Sports Dentistry",
    image: "/Images/services/sports-dentistry.webp",
    link: "/services/sports-dentistry-bayonne-nj",
  },
  {
    title: "Wisdom Teeth",
    image: "/Images/Wisdom Teeth.webp",
    link: "/services/wisdom-teeth-removal-bayonne-nj",
  },
  {
    title: "Endodontics",
    image: "/Images/services/patient-dentist-endodontics.webp",
    link: "/services/endodontics-bayonne-nj",
  },
  {
    title: "Same-day Dentistry",
    image: "/Images/services/same-day-dentistry.webp",
    link: "/services/same-day-dentistry-bayonne-nj",
  },
  {
    title: "Painless Treatment",
    image: "/Images/services/painless-treatment.webp",
    link: "/services/painless-dental-treatment-bayonne-nj",
  },
  {
    title: "Perio Protect",
    image: "/Images/services/perio-protect.webp",
    link: "/services/perio-protect-bayonne-nj",
  },
  {
    title: "Halitosis",
    image: "/Images/services/halitosis.webp",
    link: "/services/halitosis-treatment-bayonne-nj",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white pb-8 sm:pb-12">
      {/* Header Section with blue background */}
      <div className="w-full details-page-header-section py-8 sm:py-12 px-4 md:px-0 mb-8 sm:mb-12">
        <div className="text-center">
          <h1>Complete Dental Care Services in Bayonne, NJ</h1>
          <h2 className="text-center">
            Family, Cosmetic & Restorative Treatments for Every Smile
          </h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="relative bg-white rounded-xl shadow-lg overflow-hidden flex flex-col items-center w-full transition-transform hover:-translate-y-2 hover:shadow-xl border border-blue-100 h-64 sm:h-72 lg:h-80"
            >
              <div className="w-full h-2/3 relative">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover object-center rounded-t-xl"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, (max-width: 1536px) 25vw, 20vw"
                  priority={services.indexOf(service) < 5}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/20 to-transparent" />
              </div>
              <div className="flex-1 flex flex-col justify-end items-center p-3 sm:p-4 w-full">
                <h2 className="text-sm sm:text-base lg:text-lg font-bold text-primary mb-2 text-center leading-tight">
                  {service.title}
                </h2>
                <Link
                  href={service.link}
                  className="bg-primary text-white rounded-lg px-3 py-2 hover:bg-secondary text-xs sm:text-sm font-medium mb-2 transition-colors duration-200  text-center"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
