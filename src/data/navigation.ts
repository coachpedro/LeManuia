export const mainNav = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Programs",
    href: "#",
    children: [
      {
        label: "Youth Empowerment",
        href: "/programs/youth-empowerment",
        description: "Sports, education & mentorship for youth",
      },
      {
        label: "Homeownership & Credit",
        href: "/programs/homeownership",
        description: "Minority homeownership & credit building",
      },
      {
        label: "Housing Stability",
        href: "/programs/housing-stability",
        description: "Resource navigation & housing support",
      },
    ],
  },
  { label: "Impact", href: "/impact" },
  { label: "Events", href: "/events" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];
