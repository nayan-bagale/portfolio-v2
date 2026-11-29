import type { OpenSourceProject } from "./types";

export const openSource: OpenSourceProject[] = [
  {
    name: "Cal.com",
    repo: "https://github.com/calcom/cal.diy",
    pullRequests: [
      {
        number: 19103,
        title: "Fixed a scheduling bug when changing the timezone of an event without an end time",
        href: "https://github.com/calcom/cal.diy/pull/19103",
      },
      {
        number: 19342,
        title: "Moved toast notifications to Sonner",
        href: "https://github.com/calcom/cal.diy/pull/19342",
      },
    ],
  },
];
