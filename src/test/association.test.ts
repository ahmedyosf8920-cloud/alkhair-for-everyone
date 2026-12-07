import { describe, expect, it } from "vitest";
import { association, portals, socialLinks } from "@/lib/association";
import { programs } from "@/components/association/sections";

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