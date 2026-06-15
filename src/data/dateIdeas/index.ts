// data/dateIdeas/index.ts

import { DateIdea } from "@/types/dateIdea";
import { firstDateIdeas } from "./first-date-ideas";
import { romanticDateIdeas } from "./romantic-date-ideas";
import { luxuryDateIdeas } from "./luxury-date-ideas";
import { anniversaryDateIdeas } from "./anniversary-date-ideas";
import { atHomeDateIdeas } from "./at-home-date-ideas";
import { beachDateIdeas } from "./beach-date-ideas";
import { longDistanceDateIdeas } from "./long-distance-date-ideas";
import { winterDateIdeas } from "./winter-date-ideas";
import { valentineDateIdeas } from "./valentine-date-ideas";
import { cheapDateIdeas } from "./cheap-date-ideas";
import { cuteDateIdeas } from "./cute-date-ideas";
import { summerDateIdeas } from "./summer-date-ideas";
import { indoorDateIdeas } from "./indoor-date-ideas";
import { outdoorDateIdeas } from "./outdoor-date-ideas";
import { doubleDateIdeas } from "./double-date-ideas";
import { dateNightIdeas } from "./date-night-ideas";
import { birthdayDateIdeas } from "./birthday-date-ideas";
import { rainyDayDateIdeas } from "./rainy-day-date-ideas";
import { christmasDateIdeas } from "./christmas-date-ideas";
import { proposalDateIdeas } from "./proposal-date-ideas";
import { travelDateIdeas } from "./travel-date-ideas";
import { honeymoonDateIdeas } from "./honeymoon-date-ideas";

export const dateIdeas = [
  ...firstDateIdeas,
  ...romanticDateIdeas,
  ...luxuryDateIdeas,
  ...anniversaryDateIdeas,
  ...atHomeDateIdeas,
  ...beachDateIdeas,
  ...longDistanceDateIdeas,
  ...winterDateIdeas,
  ...valentineDateIdeas,
  ...cheapDateIdeas,
  ...cuteDateIdeas,
  ...summerDateIdeas,
  ...indoorDateIdeas,
  ...outdoorDateIdeas,
  ...doubleDateIdeas,
  ...dateNightIdeas,
  ...birthdayDateIdeas,
  ...rainyDayDateIdeas,
  ...christmasDateIdeas,
  ...proposalDateIdeas,
  ...travelDateIdeas,
  ...honeymoonDateIdeas,
] as DateIdea[];
