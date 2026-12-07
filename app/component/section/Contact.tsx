"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import type { IconType } from "react-icons";
import { LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { site, type SectionProps, type EstateContactData } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

const contactIcons: Record<string, IconType> = {
  LuPhone,
  LuMail,
  LuMapPin,
};

const fieldClass =
  "w-full rounded-md border border-[#c78f27] bg-[#c78f27]/[0.06] px-4 py-3 text-sm text-[#744f0a] outline-none transition-all duration-300 placeholder:text-[#744f0a]/60 hover:border-[#C6A15B]/50 focus:border-[#C6A15B] focus:bg-white/10 focus:ring-2 focus:ring-[#C6A15B]/30";

const textFieldClass = `${fieldClass} text-[#744f0a]`;

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  propertyType: "",
  budgetRange: "",
  timeline: "",
  location: "",
  message: "",
};

export default function Contact({
  data = site.contact,
  className = "",
  contentClassName = "",
}: SectionProps<EstateContactData>) {
  const {
    badge,
    title,
    description,
    contactDetails,
    placeholders,
    propertyTypes,
    buttonLabel,
  } = data;

  const [form, setForm] = useState(emptyForm);

  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: connect to your contact API / email service
    setForm(emptyForm);
  };

  return (
    <section
      id="contact"
      className={`overflow-hidden bg-gradient-to-b from-[#F6F4EE] to-[#FBFAF6] py-14 sm:py-16 lg:py-20 ${className}`}
    >
      <div
        className={`mx-auto grid max-w-[1300px] xl:max-w-[1500px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12 ${contentClassName}`}
      >
        {/* Text */}
        <div>
          <ScrollReveal direction="left">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C6A15B]">
              {badge}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#0A1330] sm:text-4xl lg:text-[2.6rem]">
              {title}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#0A1330] sm:text-[15px]">
              {description}
            </p>
          </ScrollReveal>
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {contactDetails.map((detail, i) => {
              const Icon = contactIcons[detail.icon];
              const cardContent = (
                <>
                  <Icon
                    aria-hidden="true"
                    className="text-2xl text-[#C6A15B] transition-transform duration-300 group-hover:scale-110 sm:text-3xl"
                  />
                  <span className="mt-3 block font-serif text-base text-[#0A1330] transition-colors duration-300 group-hover:text-[#c78f27]">
                    {detail.title}
                  </span>
                  <span className="mt-1 block break-words text-sm leading-relaxed group-hover:text-[#c78f27] text-[#0A1330]">
                    {detail.value}
                  </span>
                </>
              );
              const cardClassName =
                "group block rounded-md border border-[#C6A15B]/30 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/60 hover:bg-white/[0.07] hover:shadow-lg";

              return (
                <ScrollReveal
                  key={detail.id}
                  direction="left"
                  delay={120 + i * 100}
                >
                  {detail.href ? (
                    <a href={detail.href} className={cardClassName}>
                      {cardContent}
                    </a>
                  ) : (
                    <div className={cardClassName}>{cardContent}</div>
                  )}
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <ScrollReveal direction="right" duration={900}>
          <form onSubmit={handleSubmit} className="space-y-3 lg:mt-12">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder={placeholders.name}
              aria-label={placeholders.name}
              autoComplete="name"
              className={textFieldClass}
            />
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder={placeholders.phone}
              aria-label={placeholders.phone}
              autoComplete="tel"
              className={textFieldClass}
            />
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder={placeholders.email}
              aria-label={placeholders.email}
              autoComplete="email"
              className={textFieldClass}
            />
            <select
              name="propertyType"
              value={form.propertyType}
              onChange={handleChange}
              aria-label={placeholders.propertyType}
              className={`${fieldClass} ${form.propertyType ? "text-[#744f0a]" : "text-[#744f0a]"}`}
            >
              <option value="" disabled className="bg-[#0A1330]">
                {placeholders.propertyType}
              </option>
              {propertyTypes.map((option) => (
                <option key={option} value={option} className="bg-[#0A1330]">
                  {option}
                </option>
              ))}
            </select>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder={placeholders.location}
              aria-label={placeholders.location}
              className={`${textFieldClass} sm:col-span-2`}
            />
          </div>

          <textarea
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder={placeholders.message}
            aria-label={placeholders.message}
            className={`${textFieldClass} resize-none`}
          />

          <button
            type="submit"
            className="inline-flex cursor-pointer items-center justify-center rounded-md bg-[#C6A15B] px-8 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d4b172] hover:shadow-lg max-sm:w-full"
          >
            {buttonLabel}
          </button>
        </form>
        </ScrollReveal>
      </div>
    </section>
  );
}