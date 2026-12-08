// Regions offered in the selector. Add one entry per regional SVG export.
// Lane names and the stage count are read from the SVG; stageTitles (index 1..n)
// are optional short headings that override titles found in the SVG.
window.JOURNEY_REGIONS = [
  {
    id: "northumbria",
    name: "Northumbria",
    svg: "regions/northumbria/northumbria-regional-map.svg",
    stageTitles: [
      "",
      "Need identified",
      "Referral created",
      "Referral received",
      "Triage and advice",
      "Booking and preparation",
      "Waiting and RTT",
      "Seen and followed up",
      "Onward to another trust",
      "Funding and prior approval",
      "Complete and close"
    ]
  },
  {
    id: "east-midlands",
    name: "East Midlands",
    svg: "regions/east-midlands/east-midlands-regional-map.svg",
    stageTitles: [
      "",
      "Need identified",
      "Referral created",
      "Received and registered",
      "Triage and advice",
      "Redirected or rejected",
      "Booking",
      "Waiting and RTT",
      "Seen and outcome",
      "Moving between providers",
      "Complete and close"
    ]
  },
  {
    id: "south-west-london",
    name: "South West London",
    svg: "regions/SWL/south-west-london-regional-map.svg",
    stageTitles: [
      "",
      "Need identified",
      "Referral created",
      "Received and registered",
      "Triage and acceptance",
      "Rejected or redirected",
      "The wait",
      "Booking and first appointment",
      "Seen and followed up",
      "Onward to another organisation",
      "Close the loop"
    ]
  }
];
