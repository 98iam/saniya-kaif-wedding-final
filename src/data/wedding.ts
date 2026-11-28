export interface FamilyGroup {
  title: string;
  subtitle?: string;
  members: string[];
}

export const WEDDING_DATA = {
  couple: {
    bride: "Saniya",
    brideParents: "D/o Mr. Sajidali (Mofar) Yasinbhai Shaikh (Kharusha)",
    groom: "Kaif",
    groomParents:
      "S/o Late Farukbhai Haji Abdulrehman Shaikh (Haji Putti Bhai) (Erach)",
    monogram: "SK",
  },
  blessing: {
    line1: "In The Name Of Allah",
    line2: "The Most Beneficent & The Most Merciful",
  },
  hosts: {
    names: "Mrs. & Mr. Sajidali (Mofar) Yasinbhai Shaikh (Kharusha)",
    inviteLine:
      "Request the honour of your presence on the auspicious occasion of the marriage ceremony of their daughter",
    address:
      "05, Bansilal Ki Chali, Near Sama School, Pirkamal Masjid Compound, Danilimda, Ahmedabad – 380029",
    phones: ["9714244790", "9327929279"],
    whatsappPrimary: "919714244790",
  },
  events: {
    haldi: {
      title: "Phoolon Ki Mehfil",
      subtitle: "Haldi Ceremony",
      tagline:
        "You are invited to an evening filled with love, laughter & happiness",
      day: "Friday",
      date: "27th November 2026",
      dawatTime: "7:00 PM",
      venueName: "My Ashiyana",
      venueCity: "Danilimda, Ahmedabad",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Pirkamal+Masjid+Compound+Danilimda+Ahmedabad+380029",
      calendarUrl:
        "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Phoolon+Ki+Mehfil+(Haldi)+%E2%80%94+Saniya+%26+Kaif&dates=20261127T133000Z/20261127T173000Z&location=My+Ashiyana,+Danilimda,+Ahmedabad&details=Haldi+Ceremony+for+Saniya+%26+Kaif.+Dawat+at+7:00+PM.",
    },
    nikah: {
      title: "The Nikah & Dinner",
      hijriDate: "Insha Allah 19 Jumadual Akhirah 1448",
      day: "Monday",
      date: "30th November 2026",
      isoDate: "2026-11-30T18:15:00+05:30",
      nikahTime: "After Namaz-E-Maghrib",
      dinnerTime: "7:00 PM to 10:00 PM",
      venueName: "Badruddin Shaikh Party Plot",
      venueAddress: "Behrampura, Ahmedabad, Gujarat – 380028",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Badruddin+Shaikh+Party+Plot+Behrampura+Ahmedabad+380028",
      calendarUrl:
        "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Nikah+%26+Dinner+%E2%80%94+Saniya+%26+Kaif&dates=20261130T124500Z/20261130T163000Z&location=Badruddin+Shaikh+Party+Plot,+Behrampura,+Ahmedabad,+Gujarat+380028&details=Nikah+after+Namaz-E-Maghrib.+Dinner+7:00+PM+to+10:00+PM.",
    },
  },
  compliments: [
    {
      title: "Dada",
      subtitle: "Kharusha",
      members: [
        "Late Yasin Maulabax",
        "Late Husain Maulabax",
        "Haji Balimohammed Subratibhai",
        "Shekhmohammed Subratibhai",
        "Haji Habibbhai (Gadiya)",
        "Late Harunbhai (Guhand)",
        "Haji Rasidbhai (Gadiya)",
        "Javedbhai (Kotra)",
      ],
    },
    {
      title: "Nana",
      subtitle: "Erach",
      members: [
        "Late Yasinbhai Haji Abdulrehman",
        "Harunbhai Haji Abdulrehman",
        "Majidbhai Haji Abdulrehman",
        "Late Farukbhai Haji Abdulrehman",
        "Haji Subratibhai Haji Abdulrehman",
        "Firozbhai Haji Abdulrehman",
      ],
    },
    {
      title: "Chacha",
      members: [
        "Mo. Hanif (Kaliya) Yasinbhai",
        "Javed Haji Balimohammed",
        "Aabid Shekhmohammed",
        "Danish Husainbhai",
      ],
    },
    {
      title: "Mama",
      subtitle: "Erach",
      members: [
        "Yunus Yasinbhai",
        "Imtiyaz Yasin Bhai",
        "Mohsin Harunbhai",
        "Aasif Majidbhai",
        "Aamin Yasinbhai",
        "Juned Harunbhai",
        "Faisal Subatibhai",
        "Faizan Firozbhai",
      ],
    },
    {
      title: "Fupa",
      members: [
        "Faruk Subratibhai (Kotra)",
        "Irshad Nasimbhai (Kanpur)",
        "Safi Haji Valimohammed (Kotra)",
        "Aasif Haji Shahadatbhai (Kotra)",
        "Wasim Kheratibhai (Kotra)",
      ],
    },
    {
      title: "Khalu",
      members: [
        "Imran Yasinbhai (Kotra)",
        "Aspak Amirebhai (Dheri)",
        "Hanif Noormohammed (Kotra)",
        "Nasir Kabirbhai (Kotra)",
        "Javed Habibbhai (Gadiya)",
        "Mehboob Anwarbhai (Guhand)",
        "Yusuf Ramjanibhai (Lahar)",
        "Wasim Harunbhai (Guhand)",
      ],
    },
    {
      title: "Bhai",
      members: [
        "Arman Mo. Hanif",
        "Farman Mo. Hanif",
        "Arsh Aasifbhai",
        "Imad Junedbhai",
        "Aahid Junedbhai",
        "Mofik Imranbhai",
        "Mahir Sadikbhai",
        "Haris Imranbhai",
        "Humed Hanifbhai",
        "Ahmed Nasirbhai",
        "Mohmmed Nasirbhai",
        "Ali Javedbhai",
        "Azan Mehboobbhai",
      ],
    },
  ] satisfies FamilyGroup[],
  sweetWords: {
    verseLine1: "Meri Didi Ki Shadi Me Aap Ronak Banke Aana,",
    verseLine2: "Or Duao Ke Phul Barsana...",
    kids: [
      "Ishba",
      "Rehmat",
      "Umaiza",
      "Zubiya",
      "Arshalan",
      "Aayera",
      "Abaan",
      "Aariba",
    ],
  },
};
