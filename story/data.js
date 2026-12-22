// Everything the site says lives here. Change the words between the quotes,
// or press "Edit" on the page and use "Copy my data" to replace this whole file.
window.STORY = {
  // true shows a small "sample story" note on the first screen. Set to false when it is yours.
  sample: true,

  name: "Your Name",
  tagline: "Engineer and designer, working on small, useful things.",

  // picture: "kite", "book", "cap", "laptop" or "rocket"
  chapters: [
    { year: "2006", title: "Looking up", text: "It started on a rooftop with a kite and a question: what keeps it there?", picture: "kite" },
    { year: "2012", title: "The reading years", text: "Physics, history, fiction. I learned to follow an idea until it made sense.", picture: "book" },
    { year: "2019", title: "Graduation", text: "Four years of engineering, and the habit of finishing what I start.", picture: "cap" },
    { year: "2022", title: "First release", text: "I shipped software that strangers relied on, and learned to listen to them.", picture: "laptop" },
    { year: "2026", title: "On my own", text: "I left to build my own product. It launches this year.", picture: "rocket" }
  ],

  // Short values look best: "42", "1.5K", "98%"
  numbers: [
    { value: "6", label: "years writing software" },
    { value: "48", label: "projects shipped" },
    { value: "12K", label: "people using them" }
  ],

  // day: Mon, Tue, Wed, Thu, Fri, Sat or Sun. time: 24-hour, "09:30"
  classes: [
    { day: "Mon", time: "09:30", subject: "Design studio" },
    { day: "Tue", time: "14:00", subject: "Computer science" },
    { day: "Wed", time: "11:00", subject: "Statistics" },
    { day: "Thu", time: "16:15", subject: "Jazz piano" },
    { day: "Fri", time: "10:00", subject: "Creative writing" }
  ],

  // Optional. The time zone of your classes, such as "Asia/Kolkata" or "Europe/London".
  // Leave it empty to use each visitor's own clock.
  timeZone: "",

  contact: {
    email: "hello@example.com",
    links: [
      { label: "My website", url: "https://example.com" }
    ]
  }
};
