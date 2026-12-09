import { describe, expect, it } from "vitest";
import { association, portals, socialLinks } from "@/lib/association";
import { createVolunteerWhatsAppUrl, programs, volunteerRegistrationSchema } from "@/components/association/sections";

describe("Association legal details", () => {
  it("uses registration number 2069", () => {
    expect(association.registrationNumber).toBe(2069);
  });
  it("uses 2018 as the founding year", () => {
    expect(association.foundedYear).toBe(2018);
  });
  it("uses 2018 as the registration year", () => {
    expect(association.registrationYear).toBe(2018);
  });
  it("operates in Egypt", () => {
    expect(association.operatingCountry).toBe("جمهورية مصر العربية");
  });
  it("keeps case registration on the existing external portal", () => {
    expect(portals[0]?.href).toBe("https://ahmedyosf8920-cloud.github.io/jameih.-/portal.html");
  });
});

describe("Homepage initiatives", () => {
  it("shows exactly six requested initiatives in the requested order", () => {
    expect(programs.map((program) => program.title)).toEqual([
      "كفالة الأيتام",
      "المساعدات النقدية للأسر",
      "توزيع كراتين المواد الغذائية",
      "بطاطين وكسوة الشتاء",
      "تجهيز العرائس غير القادرات",
      "الرعاية الصحية ودعم المستشفيات",
    ]);
  });
});

describe("Social links", () => {
  it("keeps the three requested profiles in order", () => {
    expect(socialLinks.map(({ platform, href }) => [platform, href])).toEqual([
      ["facebook", "https://www.facebook.com/share/1SKRheGhW8/"],
      ["youtube", "https://www.youtube.com/@alkhair-lilgamee"],
      ["instagram", "https://www.instagram.com/alkhair_lilgamee"],
    ]);
  });
});

describe("Volunteer registration", () => {
  const requiredValues = { name: "أحمد يوسف", phone: "01147270703", location: "", age: "", availability: "" };

  it("requires a name and mobile number while allowing every optional field to be blank", () => {
    expect(volunteerRegistrationSchema.safeParse(requiredValues).success).toBe(true);
    expect(volunteerRegistrationSchema.safeParse({ ...requiredValues, name: " " }).success).toBe(false);
    expect(volunteerRegistrationSchema.safeParse({ ...requiredValues, phone: "" }).success).toBe(false);
  });

  it("validates and URL-encodes all entered details for the association WhatsApp chat", () => {
    const url = createVolunteerWhatsAppUrl({
      name: "أحمد يوسف",
      phone: "01147270703",
      location: "بني سويف",
      age: "28",
      availability: "تنظيم الفعاليات",
    });
    const encodedMessage = url.split("?text=")[1] ?? "";
    const message = decodeURIComponent(encodedMessage);

    expect(url.startsWith(`${association.whatsappUrl}?text=`)).toBe(true);
    expect(message).toContain("الاسم: أحمد يوسف");
    expect(message).toContain("رقم الموبايل: 01147270703");
    expect(message).toContain("المنطقة أو العنوان: بني سويف");
    expect(message).toContain("السن: 28");
    expect(message).toContain("المهارة أو وقت التطوع المتاح: تنظيم الفعاليات");
  });
});