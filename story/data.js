// Everything the site says and shows lives here. Change the words between the quotes,
// or press "Edit" on the page and use "Copy my data" to replace this whole file.
window.STORY = {
  name: "Rounak Saraf",
  tagline: "I build tools that help teams find the right person.",

  // How your cartoon looks.
  // hair: "short", "wavy" or "long". beard: "none", "stubble" or "full". glasses: "yes" or "no"
  look: {
    skin: "#c68863", hairColor: "#1d1416", hair: "wavy", beard: "none", glasses: "no",
    jacket: "#efe8ea", shirt: "#241220", trousers: "#6d5468"
  },

  // What you say in each scene, in order. The scenes themselves are fixed:
  // hello, the problem, the app, search, proof, team, try it, goodbye.
  scenes: [
    { title: "Hi, I'm Rounak.", text: "Give me one minute. I want to show you an app I made." },
    { title: "It began with a question.", text: "Nobody could say who knew what. The staff sheet was out of date, and the real answers were buried in chats." },
    { title: "So I built this.", text: "A live skills inventory. Everyone on the team, and what they can really do, on one page." },
    { title: "Ask, and it answers.", text: "Type a skill and the right people come forward, strongest first." },
    { title: "Every skill has proof.", text: "Open a person and you see the work behind the rating, not just a claim." },
    { title: "It even picks the team.", text: "For each need it suggests a lead and a backup, and warns you when only one person can do the job." },
    { title: "Now you try it.", text: "Search for Python, or tap a person. It's a working demo." },
    { title: "Thanks for watching.", text: "If your team needs something like this, I'd love to talk." }
  ],

  problem: { question: "Who here knows SQL?", facts: [
    { value: "214", label: "chat messages to dig through" },
    { value: "6", label: "project notes to read" }
  ] },

  // The demo app. These people are invented. level: 1 basic, 2 working, 3 expert.
  app: {
    name: "Live Skills Inventory",
    people: [
      { name: "Asha Verma", role: "Data analyst", skills: "SQL 3, Python 2, Statistics 2", proof: "Rebuilt the customer database queries. Reports now run in minutes." },
      { name: "Dev Malhotra", role: "Researcher", skills: "Survey design 3, Tamil 3, Statistics 1", proof: "Led thirty interviews and wrote the guide the team still uses." },
      { name: "Sara Thomas", role: "Client lead", skills: "Presenting 3, Proposals 3, SQL 1", proof: "Presented the final results and won the follow-on project." },
      { name: "Imran Sheikh", role: "Data scientist", skills: "Python 3, SQL 2, Statistics 3", proof: "Built the forecast model and explained it to a non-technical team." },
      { name: "Nina Kapoor", role: "Designer", skills: "Dashboards 3, Survey design 2, Presenting 2", proof: "Redesigned the main dashboard after watching five people use it." },
      { name: "Leo Fernandes", role: "Operations", skills: "Budgeting 3, Dashboards 2, Proposals 1", proof: "Found and fixed the double-counted costs in the yearly budget." }
    ],
    search: "SQL",
    team: [
      { need: "Customer data", lead: "Asha Verma", backup: "Imran Sheikh" },
      { need: "Survey design", lead: "Dev Malhotra", backup: "Nina Kapoor" },
      { need: "Tamil interviews", lead: "Dev Malhotra", backup: "" },
      { need: "Client presenting", lead: "Sara Thomas", backup: "Nina Kapoor" }
    ]
  },

  // Shown on the last screen. Leave empty to hide.
  contact: { email: "", links: [] }
};
