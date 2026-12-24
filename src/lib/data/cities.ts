import type { RawFaq, RawReadme } from "@/lib/listicle/types";

/*
 * City pages at /categories/web-development/<slug>.
 *
 * To add a city, add an entry here and make sure agencies in
 * src/data/listicles.json use the same `location.city`. The page filters the
 * UAE ranking to that city and numbers it from 1, so scores live in one place.
 * A city with no agencies gets no page.
 */
export type City = {
  slug: string;
  /** Must match `location.city` in listicles.json exactly. */
  name: string;
  readme?: RawReadme;
  /** Extra questions. The "top agencies" and cost answers are written from the ranking. */
  faqs?: RawFaq[];
};

export const cities: City[] = [
  {
    slug: "dubai",
    name: "Dubai",
    readme: {
      title: "Hiring a web development agency in Dubai",
      summary:
        "Dubai has the larger group of agencies in this directory. Several run sales and project management in the city and build somewhere else, so ask where the developers sit before you compare rates.",
      sections: [
        {
          heading: "Where the teams work",
          body: "The agencies here are set up differently, and that affects meetings and working hours.",
          bullets: [
            "Blink22 has locations in Dubai, Alexandria and Doha",
            "CodeFulcrum has offices in UAE, Pakistan and the United States",
            "Musemind is headquartered in Dubai, with offices in Riyadh, Berlin and Dhaka",
            "Blue Beetle is a Dubai agency whose team works remotely",
          ],
        },
        {
          heading: "Match the agency to the build",
          body: "Blue Beetle builds mostly on Webflow. Digital Gravity and Tequila work with WordPress. Lumitech, CodeFulcrum and Shakuro take on web apps in React, Node.js, Django or Ruby on Rails. Each profile lists the services in full.",
        },
      ],
    },
    faqs: [
      {
        question: "Do Dubai web agencies build Arabic websites?",
        answer:
          "Many do, but quality varies. Ask for the link to a live Arabic site the agency built, then open it on your phone. Menus, forms and icons should be mirrored, not only the text translated.",
      },
    ],
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    readme: {
      title: "Hiring a web development agency in Abu Dhabi",
      summary:
        "Every agency on this page gives Abu Dhabi as its base on Clutch and on its own website. We left out firms that list a branch in the city on Clutch but do not mention it on their own site.",
      sections: [
        {
          heading: "What each agency is known for",
          body: "The four are quite different, so start with the kind of work you need.",
          bullets: [
            "Projecx builds software for government bodies and property companies, including Abu Dhabi’s real estate regulator",
            "Digitance Pro builds WordPress and Next.js websites, many of them for doctors and clinics",
            "MMB Technology covers websites, online stores and mobile apps",
            "OrientMCT is a training and consulting firm that also builds websites and portals",
          ],
        },
        {
          heading: "Check references yourself",
          body: "None of these agencies had a Clutch review when we checked in December 2026, and that lowers their results score. Ask each one for two clients you can call, and open the live sites it says it built.",
        },
      ],
    },
    faqs: [
      {
        question: "Why do the Abu Dhabi agencies score lower than the Dubai ones?",
        answer:
          "Mostly because of reviews. Two of the five results checks use the Clutch rating and review count, and an agency with no reviews gets no points for either. The scores measure public evidence, so a good agency with little published about it will still score low.",
      },
      {
        question: "Can a Dubai agency build a website for an Abu Dhabi company?",
        answer:
          "Yes. The two cities are about 90 minutes apart by road, and most website projects run on video calls anyway. If you need regular meetings in person, or your organisation prefers suppliers licensed in Abu Dhabi, start with the agencies on this page.",
      },
    ],
  },
];

export const getCity = (slug: string) => cities.find((city) => city.slug === slug);
