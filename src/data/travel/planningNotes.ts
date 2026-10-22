import type { TravelDestination } from "@/types/travel";

type PlanningNote = { base: string; pace: string; check: string };
// Editorial planning suggestions, not live availability, quotes or access guarantees.
const notes: Record<string, PlanningNote> = {
  maldives: {
    base: "Decide between a resort-island stay and a local-island stay before comparing rooms. Ask each property what dining, transfers and activities are actually included; a cheaper room can have a more expensive total stay.",
    pace: "Keep arrival day free of prepaid experiences. For a four-night stay, reserve one water activity and one special meal, leaving the remaining time flexible for conditions and rest. A room change midway through a short stay may consume useful holiday time.",
    check: "Ask the resort to confirm the transfer mode, last connection, luggage allowance and missed-connection arrangements against your flight times. Amilla's transfer guidance, for example, explains its daylight seaplane restrictions; your property's arrangements may differ."
  },
  bali: {
    base: "Choose a coast-based stay for beach time or an Ubud base for an inland itinerary. If you want both, compare a split stay with the cost and effort of daily return transfers. A hotel described as being in Bali may be far from the activities on your list.",
    pace: "Group outings by area rather than crossing the island repeatedly. A workable five-night outline is two inland nights and three coastal nights, with the transfer day kept light. This is a sample structure, not a promise about journey times.",
    check: "Request a door-to-door transfer estimate for your actual arrival time. Confirm access requirements directly with cultural sites and ask a proposed guide what entrance charges, parking and waiting time their quote includes."
  },
  paris: {
    base: "Choose a base around the neighbourhoods you intend to explore rather than paying only for a landmark view. Compare walking access, nearby transport and room size; a balcony shown in photographs may belong to a different room category.",
    pace: "For three full days, plan one major timed attraction each day and leave the other half for a neighbourhood walk and meal. Put a Seine outing on a different evening from your most tiring museum day.",
    check: "Book attraction tickets through the venue's own website and check closure days, security rules and cancellation conditions. For a photographed proposal, ask the venue about tripods, commercial photography and decorations before paying a supplier."
  },
  santorini: {
    base: "Compare a caldera-facing stay with a beach or village base. Pay attention to the room's exact view, whether a terrace is private, and the route from the drop-off point; an appealing photograph does not describe step-free access.",
    pace: "Choose one sunset evening as your main celebration and keep a second evening available as backup. Avoid booking a boat trip immediately before an important dinner, particularly when the dinner cannot be moved.",
    check: "Ask the property about steps, luggage help, pool privacy and seasonal services. Confirm the operating dates and cancellation terms of boats and restaurants rather than assuming everything shown online is available on your travel dates."
  },
  switzerland: {
    base: "Choose one mountain base and one city or lake base if you have enough nights, rather than changing hotels daily. Compare the full transport plan with individual tickets before buying a pass.",
    pace: "Leave your clearest forecast day flexible for a mountain excursion. Put an indoor or lower-elevation alternative beside every weather-dependent outing, and allow time to enjoy the base itself.",
    check: "Use the transport and mountain operator's timetable for your dates, including last descents and maintenance closures. Ask about luggage storage when a scenic journey falls between hotel check-out and check-in."
  },
  kashmir: {
    base: "Decide which parts of the trip need separate bases instead of treating Srinagar, Gulmarg and Pahalgam as interchangeable hotel locations. Compare a smaller route with longer stays against daily transfers.",
    pace: "Build a flexible first day and avoid attaching a non-refundable celebration to an arrival or mountain-transfer day. Keep a local alternative for each excursion that depends on road access or weather.",
    check: "Check current official travel advisories, local access conditions and operator cancellation terms before paying. Ask who provides each transfer and what happens if the planned route or activity becomes unavailable."
  },
  kerala: {
    base: "Choose between a coast, hill and backwater focus before adding stops. Kerala is a region, so a single hotel should not be assumed to provide easy access to every experience pictured in a statewide guide.",
    pace: "For a short trip, pair two nearby bases rather than trying to include every landscape. Keep a houseboat night separate from a long arrival journey so that boarding deadlines do not dominate the day.",
    check: "Confirm the boat category, private or shared use, boarding location, air-conditioning schedule and full meal inclusions in writing. Ask what the operator substitutes if sailing conditions change."
  },
  dubai: {
    base: "Compare a beach, marina or city base against the activities you actually want. Include daily transport in the comparison; a cheaper room away from your plans may require more paid journeys.",
    pace: "Group city sights together and reserve a separate half-day for an organised desert outing. Keep outdoor celebrations flexible and choose a comfortable indoor alternative for your dates.",
    check: "Check official entry guidance for your nationality and the specific venue's dress, photography and reservation requirements. Ask excursion providers about pickup zones, shared versus private service and all extra charges."
  },
  thailand: {
    base: "Select a particular island, coast or city before comparing Thailand packages. Check the arrival airport and onward journey rather than assuming the advertised beach is close to your flight.",
    pace: "For a shorter honeymoon, stay in one region instead of combining several islands and a city. Leave the day before your international departure free from an ambitious boat-and-road connection.",
    check: "Verify the actual boat or flight schedule, weather cancellation terms and luggage rules. Check the entry requirements that apply to your passport using official immigration guidance before booking."
  },
  udaipur: {
    base: "Compare an old-city base with a more secluded property outside it. Ask what a lake-view room actually overlooks, whether the view is private, and how you reach the hotel with luggage.",
    pace: "Combine a palace or old-city outing with a slower afternoon. Put a special dinner on a separate evening from your arrival, and leave room for an unhurried lakeside walk.",
    check: "Confirm venue opening times, restaurant reservations and any boat access directly. For a proposal, obtain written permission for photographers or decorations rather than relying on a public setting being exclusive."
  },
  goa: {
    base: "Choose a particular beach area before choosing a hotel. Compare a quieter stay with a nightlife-focused base and ask how close the room really is to the beach, restaurants and road noise.",
    pace: "Stay within one part of Goa for a short break. Choose one celebration evening, one local outing and plenty of beach downtime rather than spending each day travelling between distant beaches.",
    check: "Confirm seasonal facilities, beach access and the exact airport transfer. Ask the hotel about events taking place during your stay if quiet evenings matter to you."
  },
  munnar: {
    base: "Compare the property location with your planned viewpoints and town visits. A secluded hill stay may be right for rest but less convenient for repeated restaurant or sightseeing trips.",
    pace: "Give each day one main excursion and leave time at the property. Avoid a tightly timed special meal immediately after a long road transfer, and prepare a rainy-day plan you would both enjoy.",
    check: "Ask about the last approach road, pickup arrangements and room heating or cooling. Check access and permitted visiting hours with the operator of any estate or attraction you want to enter."
  },
  manali: {
    base: "Compare a town base with a quieter outlying stay, including how you will reach meals and activities. Ask about parking, the approach road and heating before choosing purely from mountain-view photographs.",
    pace: "Use the first day for settling in rather than an ambitious mountain outing. Schedule one major excursion per day with a nearby alternative, and keep your departure connection realistic.",
    check: "Check current road and weather information with official local sources and your transport provider. Snow, specific routes and adventure activities should never be treated as guaranteed package inclusions."
  },
  ooty: {
    base: "Choose whether easy town access or a quieter hillside stay matters more. Ask for the property's exact location and transfer arrangements rather than assuming every Ooty-area hotel is central.",
    pace: "Pair one garden or viewpoint visit with a relaxed afternoon. If a heritage rail journey matters to you, plan the rest of the day around its confirmed departure rather than adding it as an afterthought.",
    check: "Verify rail availability through the official booking channel and check attraction opening hours. Ask how the property handles mist, rain and access disruptions during your dates."
  },
  alleppey: {
    base: "Decide between staying on land with a backwater outing and booking an overnight houseboat. Compare the privacy and sleeping arrangements, not just the photograph of the boat exterior.",
    pace: "Arrive with a buffer before boarding. Keep your evening simple and confirm when the boat cruises and when it moors, so your expectations match the operator's actual schedule.",
    check: "Request the vessel category, boarding point, crew arrangements, meal plan, air-conditioning hours and weather policy in writing. Confirm whether the advertised boat is the one assigned to you."
  },
  coorg: {
    base: "Compare an estate stay with a base nearer the outings on your list. Ask about meal availability and transport because a secluded property can require advance planning for dinner and sightseeing.",
    pace: "Choose one estate or nature outing and leave time to enjoy the stay itself. Avoid combining several distant stops with a celebration dinner on the same day.",
    check: "Confirm approach-road conditions, mobile connectivity if needed, and the permissions for estate visits. Use a locally permitted guide where required rather than treating private land as open access."
  },
  venice: {
    base: "Compare the walk from your actual arrival stop with the room's location. Bridges, luggage and a late arrival may matter more than a small difference in nightly rate.",
    pace: "Choose one major sight each day and leave time to explore one neighbourhood slowly. Arrange a special boat experience separately from your arrival transfer so delays do not consume the occasion.",
    check: "Check official visitor requirements for your dates and the boat operator's pickup, duration and cancellation terms. Ask the property about stairs and luggage support if access is a concern."
  },
  kyoto: {
    base: "Choose a base around your transport and dining needs. For a traditional stay, check meal times, bathroom arrangements and check-in rules before booking a room from its appearance alone.",
    pace: "Group temples and gardens by area rather than crossing the city repeatedly. Plan one early outing, a quieter afternoon and an evening meal with enough time to travel without rushing.",
    check: "Use each site's own visitor guidance for opening hours, photography and private-area restrictions. Ask permission before photographing people and avoid entering residential or restricted paths for a picture."
  },
  prague: {
    base: "Compare an old-town stay with a quieter nearby base. Check overnight noise and the walking route with luggage, especially if your chosen accommodation is above a busy street.",
    pace: "Separate a castle-area visit from a long old-town day. Keep a riverside walk or relaxed cafe stop available as an alternative to another timed attraction.",
    check: "Verify attraction opening hours and the inclusions of any sightseeing pass. Confirm whether a river outing includes a meal, a reserved seat or only the cruise itself."
  },
  mauritius: {
    base: "Compare the coast and nearby outings rather than choosing only by resort photography. Ask about beach access, meal plans and the full airport transfer before deciding on a property.",
    pace: "Alternate a day out with a day near your base. Keep a sea excursion flexible and avoid placing your most important dinner immediately after a weather-dependent boat trip.",
    check: "Confirm the operator's weather policy and water-activity suitability for both partners. Check passport-specific entry requirements and any documents requested by your accommodation using official sources."
  },
  andaman: {
    base: "Choose the islands you can comfortably visit within your available nights. Compare a smaller itinerary with longer stays against a package that uses several days moving between ports.",
    pace: "Leave space around ferry connections and avoid planning a prepaid celebration immediately after an island transfer. Keep the final connection to your departure airport conservative.",
    check: "Verify ferry schedules and booking conditions with the operator, and check official access requirements for your nationality and route. Confirm cancellation arrangements if a sailing is changed."
  },
  'bora-bora': {
    base: "Compare a main-island stay with a resort on a separate islet. Include boat transfers, dining choices and access to outings when comparing the total cost of each option.",
    pace: "Keep the first day gentle after your connections. Choose one lagoon outing and leave unscheduled days around it rather than treating every evening as a non-refundable event.",
    check: "Confirm every flight and boat connection, baggage allowance and missed-transfer policy. Ask whether meals, activities and airport transfers are included in the quoted room package."
  },
  'lake-como': {
    base: "Choose a specific lakeside town and compare how you will reach it. A lakeside address does not by itself tell you how convenient restaurants, ferries or your intended villa visit will be.",
    pace: "Stay in one base and select a small number of outings. Keep a boat-based celebration on a flexible day and arrange an appealing land-based alternative.",
    check: "Check seasonal ferry timetables and the opening dates of gardens and villas. Confirm the exact pickup pier and whether a private boat quote includes fuel, waiting time and weather cancellation."
  },
  amalfi: {
    base: "Compare towns using the transfer and luggage route to your actual room. Ask about stairs, parking and the distance from a drop-off point before committing to a cliffside stay.",
    pace: "Choose one town or excursion per day instead of a long checklist. Keep a sea outing separate from your arrival and final travel days, with a local alternative if conditions change.",
    check: "Confirm seasonal transport schedules and your hotel's arrival instructions. Ask boat and driver providers to list pickup points, waiting time, luggage limits and cancellation terms."
  }
};

export function getDestinationPlanning(destination: TravelDestination) {
  const key = Object.keys(notes).find((place) => destination.slug.includes(place));
  if (!key) return [];
  const note = notes[key];
  const sections = [
    { title: `Choosing a base for ${destination.title}`, content: note.base },
    { title: "A manageable trip outline", content: note.pace },
    { title: "Questions to resolve before paying", content: note.check },
  ];
  if (destination.category === "proposal-destination") sections.push({
    title: "Make the proposal comfortable for both of you",
    content: "Discuss marriage before arranging a surprise proposal. Choose a public or private setting that your partner would welcome, keep the ring secure during travel, and ask the venue to confirm permission for any photographer, music or decorations. Agree a weather backup with suppliers and leave space for your partner to respond without an audience or schedule applying pressure. A reservation does not guarantee exclusive use of a public viewpoint."
  });
  return sections;
}
