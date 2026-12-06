export const NARRATIVE_STEPS = [
  { id: "attitude", kicker: "", title: "Where did you hear about GoBirdie?", subtitle: "" },
  { id: "hcp", kicker: "", title: "Your Current HCP", subtitle: "Your handicap index (e.g. 12.5). If you are a plus handicap, enter 0" },
  {
    id: "units",
    kicker: "",
    title: "Yards or meters?",
    subtitle:
      "Choose how distances and temperatures are shown in the app.",
  },
  {
    id: "ball",
    kicker: "",
    title: "The golf ball you play with?",
    subtitle:
      "Ball compression affects spin, and how the material reacts in different conditions.",
  },
  {
    id: "side",
    kicker: "",
    title: "Left or right-handed?",
    subtitle:
      "We use this for spin-tilt, and wind direction corrections for your shot shape.",
  },
  {
    id: "outro",
    kicker: "",
    title: "Your profile is calibrated",
    subtitle:
      "Next, choose how to build your club profile: \n Full Launch Monitor numbers or carry-distance estimates. \n You can change your profile preferences anytime in the app settings.",
  },
] as const;

export type NarrativeStep = (typeof NARRATIVE_STEPS)[number];

export const FLOW_PREF_COUNT = 5;
export const FLOW_TOTAL = FLOW_PREF_COUNT + 1;
