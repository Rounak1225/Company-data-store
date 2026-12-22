// Everything the site says lives here. Change the words between the quotes,
// or press "Edit" on the page and use "Copy my data" to replace this whole file.
window.STORY = {
  // true shows a small "sample story" note on the first screen. Set to false when it is yours.
  sample: true,

  name: "Your Name",
  tagline: "I make things, then I make them fly.",

  // picture: "kite", "book", "cap", "laptop" or "rocket"
  chapters: [
    { year: "2006", title: "First flight", text: "A paper kite, a windy roof and a very long string. I have been looking up ever since.", picture: "kite" },
    { year: "2012", title: "Lost in books", text: "I read everything on the shelf, then asked the library for a bigger shelf.", picture: "book" },
    { year: "2019", title: "Hats off", text: "Four years, one square hat. I threw it as high as I could.", picture: "cap" },
    { year: "2022", title: "Hello, world", text: "My first program printed two words. My second one had users.", picture: "laptop" },
    { year: "2026", title: "Lift off", text: "Now I build my own ideas and send them out into the world.", picture: "rocket" }
  ],

  // Short values look best: "42", "1.5K", "98%"
  numbers: [
    { value: "20", label: "years of being curious" },
    { value: "48", label: "projects finished" },
    { value: "1.2K", label: "cups of tea" }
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
