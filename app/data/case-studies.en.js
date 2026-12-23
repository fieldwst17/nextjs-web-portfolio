// English text for the case studies in case-studies.js, matched by slug.
// Keep the sections and the order of items the same as the Thai version. Only
// text lives here: stack, screenshots and database tables come from there.
// A project without an entry shows its Thai case study in both languages.
const ENGLISH = {
  "fleet-maintenance": {
    lead: "A system that keeps vehicle repair in one flow, from a service falling due or a reported problem to issuing parts, closing the job and approving the cost for accounting.",
    facts: [
      ["Type", "Internal web application"],
      ["Category", "Logistics / vehicle maintenance"],
      ["Role", "Full-Stack Developer"],
      ["Timeline", "Nov to Dec 2026"],
    ],
    problem: {
      summary:
        "One repair involves several people: a driver reports it, a mechanic fixes it, the store issues parts and accounting receives the total. If each keeps separate notes, nobody sees the whole picture of that vehicle or can say what the money was spent on.",
      who: [
        ["Fleet manager", "Needs to know which vehicles are due, which are in repair and what it costs"],
        ["Mechanic", "Needs to know which job comes first and whether there are enough parts"],
        ["Accounting", "Needs a document to refer to before recording an expense"],
      ],
      impact: [
        "Vehicles miss their service because mileage and dates have to be compared by hand",
        "Parts counts do not match, and nobody can trace who used them on which job",
        "Tax, compulsory insurance or other cover expires without a reminder",
        "Repair costs have no reference number, so checking them later is difficult",
      ],
      why: "The data is already connected. Closing one job affects the mileage, the next service, the vehicle status and the amount waiting for approval. Updating each by hand makes it easy to miss one, so it suits a system that does them all at once.",
    },
    analysis: {
      users: [
        ["Admin / manager", "Can do everything, including approving expenses and managing users"],
        ["Mechanic / driver", "Adds and edits repair data but cannot approve expenses"],
        ["Guest", "Can only view, and does not see the users page"],
      ],
      functional: [
        "Vehicle register, documents and mileage history",
        "Maintenance plans by distance or time",
        "Work orders for in-house and outside repairs",
        "Spare parts stock: receive, issue, return and count",
        "Expense approval with PDF and Excel export",
      ],
      nonFunctional: [
        "Stock must stay correct even when people issue parts at the same time",
        "Every change must check identity and permission first",
        "Parts search must be quick without loading the whole store",
        "It must work for companies with or without a parts store",
      ],
      rules: [
        "Service is due by distance or time, whichever comes first",
        "Parts cannot be issued beyond the balance, and cancelling a job returns them",
        "Outside repairs need an invoice number before closing (can be changed in settings)",
        "Only closed jobs with a total above 0 can be approved",
        "A rejection must include a reason",
      ],
      stories: [
        ["Manager", "See overdue vehicles first, to schedule their repair in time"],
        ["Mechanic", "Issue parts from the work order, without writing it down elsewhere"],
        ["Accounting", "Get approved items for a date range, to record them in the accounts"],
      ],
      workflow: {
        title: "How a work order moves",
        steps: [
          ["Report", "From the vehicle page, the dashboard or a plan that is due"],
          ["Schedule", "Set the date, the garage and the person responsible"],
          ["Repair", "The vehicle is marked in repair and parts can be issued"],
          ["Close", "Items are locked, mileage and next service are updated"],
          ["Approve", "An approval number is issued for accounting"],
        ],
      },
    },
    design: {
      summary:
        "The work order is the center of the system. Everything that happens to a vehicle goes through one. Maintenance plans lead into it, and stock and expenses follow from it, so any figure can be traced back to a job.",
      architecture: [
        ["Screens", "React Server Components show the data; interactive parts use Client Components with React Query"],
        ["Changing data", "Every Server Action goes through one wrapper that checks permission and turns errors into Thai messages"],
        ["Business rules", "Separate modules for stock, maintenance plans and expenses"],
        ["Database", "PostgreSQL on Neon through Prisma, guarded by transactions and unique indexes"],
      ],
      erdNote: "Shows only the main tables and relationships for repairs and stock",
      api: [
        ["ACTION", "changeWorkOrderStatus", "Changes the status and everything that follows in one transaction"],
        ["ACTION", "addWorkOrderItem", "Adds labor or parts, reduces stock and recalculates the total"],
        ["ACTION", "approveWorkOrderCost", "Approves and issues a number, for admins and managers only"],
        ["GET", "/api/parts?q=", "Searches parts and returns up to 20 items"],
        ["GET", "/api/health", "Checks that the app can reach the database"],
      ],
      decisions: [
        {
          title: "Record history every time stock changes",
          why: "A balance alone cannot say why it changed. Keeping the quantity, the balance after, the person and the work order makes it possible to trace.",
          alternative: "Store only the balance in the parts table",
          tradeoff: "One more row on every change, and every place must go through the same function",
        },
        {
          title: "Check and reduce stock in one UPDATE",
          why: "If the balance is read first and written later, two people can take the last part at the same time. A condition in the UPDATE lets only one succeed.",
          alternative: "Read the balance and check it in code before saving",
          tradeoff: "When it fails, the data must be read again to tell the user how many are left",
        },
        {
          title: "Let the parts store be turned on or off in settings",
          why: "Companies that send all repairs outside have no store. Forcing them to record stock would add work with no benefit.",
          alternative: "Use the same steps for every company",
          tradeoff: "Every place that touches parts must support both modes",
        },
      ],
    },
    implementation: {
      features: [
        {
          title: "Work orders",
          text: "Status, costs and vehicle details on one page, so a mechanic can see which step the job is at and how much has been spent.",
          frontend: "A step bar shows the status, the form changes with the repair type, and parts search waits 250 ms before sending",
          backend: "Closing a job updates mileage, the service cycle, the vehicle status and the approval status in one transaction",
        },
        {
          title: "Maintenance plans",
          text: "Vehicles are sorted by urgency with overdue ones on top, and a work order can be created straight from a plan.",
          frontend: "Shows the distance and days left or overdue, with filters by status",
          backend: "Warns when 1,000 km or 14 days or less remain, and starts the next cycle when the job is closed",
        },
        {
          title: "Spare parts history",
          text: "Every receipt, issue, return and adjustment is shown with the balance after it, the work order and the person.",
          frontend: "Each entry links to the work order it came from",
          backend: "Every change goes through moveStock(), which saves the balance and the history together",
        },
        {
          title: "Expenses and approval",
          text: "Approved jobs have a reference number, with labor, parts and other costs separated and ready for accounting.",
          frontend: "Choose a date range, print an A4 document or export to Excel",
          backend: "Checks the role before approval and uses a unique index to prevent duplicate numbers",
        },
      ],
      diagram: {
        type: "stock",
        title: "Behind the scenes: two mechanics take the last part at the same time",
      },
    },
    results: {
      status:
        "A demo is available in guest mode. The screenshots show test data and there are no figures from real use yet, so this section describes the benefits expected from the design.",
      answers: [
        ["Vehicles miss their service", "The system calculates the next service and shows the most urgent first"],
        ["Parts counts do not match", "Stock cannot go below zero, and every balance has a history behind it"],
        ["Repair costs are hard to check later", "Every approved amount has a number, an approver and a work order"],
      ],
      expected: [
        "Less repeated entry, because closing a job once updates everything related",
        "Questions about cost can be answered from documents in the system",
        "Repairs can be planned ahead instead of waiting for a breakdown",
      ],
    },
    lessons: {
      challenges: [
        ["Cancelling a job must return every part", "All parts are returned in the same transaction as the status change. If anything fails, everything is rolled back"],
        ["Work order numbers clash when created together", "The unique index decides, and the system tries a new number when one is taken"],
        ["Companies repair in different ways", "In-house and outside repairs are separate types but share the same closing and approval steps"],
      ],
      learned: [
        "Rules that must never fail belong in the database, not only on the screen",
        "The history of data is as valuable as its current state",
      ],
      next: [
        "Add automated tests for issuing stock and closing jobs",
        "Send reminders outside the system when a vehicle or document is nearly due",
        "Receive mileage from GPS, which the data structure is already prepared for",
      ],
    },
    role: {
      contributions: [
        ["Seeing the problem", "Followed one repair from start to finish to see where information changes hands"],
        ["Setting priorities", "Built work orders first as the core, then added stock, approval and reports"],
        ["Choosing an approach", "Put correct data ahead of write speed, because wrong balances are harder to fix later"],
        ["Checking", "Used test data that can be created and cleared, added a health endpoint and documented the steps for every menu"],
      ],
    },
  },

  dormitory: {
    lead: "A system that keeps rooms, tenants, contracts, meters, bills and payments in one place, so a dormitory manager can finish the monthly billing without copying numbers between books.",
    facts: [
      ["Type", "Internal web application"],
      ["Category", "Property / rental dormitory"],
      ["Role", "Full-Stack Developer"],
      ["Timeline", "Dec 2025 to Nov 2026"],
    ],
    problem: {
      summary:
        "One rent bill needs data from several places: the contract, the room price, last month's meter reading and the water and electricity rates. When it is all on paper, every month end means looking it up and calculating again, room by room.",
      who: [
        ["Dormitory manager", "Reads meters, issues bills and follows up payments every month"],
        ["Dormitory owner", "Wants to know how many rooms are empty and how much is unpaid"],
        ["Tenant", "Wants a bill that clearly shows where the total comes from"],
      ],
      impact: [
        "Water and electricity units can be miscalculated, because last month's reading has to be looked up",
        "The total unpaid amount is not visible until every bill is opened",
        "When a tenant moves, it becomes unclear which room the old bills belong to",
      ],
      why: "The work repeats every month with the same rules, and this month's data is the starting point for the next. Keeping it in one database reduces both copying and mistakes.",
    },
    analysis: {
      users: [
        ["Dormitory manager", "Daily use: adds rooms, tenants and contracts, issues bills and receives payments"],
        ["Dormitory owner", "Views the dashboard and summary reports"],
      ],
      functional: [
        "Manage rooms, tenants and contracts, including co-tenants",
        "Import many contracts from Excel",
        "Issue bills from meter readings and set rates",
        "Take several payments per bill, and void an entry with a reason",
        "Dashboard, reports and a 3D room map",
      ],
      nonFunctional: [
        "Works on both computers and phones",
        "Thai invoices must display correctly on every device",
        "Bill status must follow Thai time, not the server's clock",
      ],
      rules: [
        "Without a due date, the 5th of the next month is used",
        "A contract cannot be moved into a room that still has an open contract",
        "Changing water or electricity rates must not change old bills",
        "A contract past its end date without a move-out counts as still renting",
      ],
      stories: [
        ["Manager", "Enter only the new meter reading and get the bill total at once"],
        ["Manager", "Move a tenant to another room with the old bills intact"],
        ["Owner", "Open the first page and know what needs attention first"],
      ],
      workflow: {
        title: "From an empty room to a payment",
        steps: [
          ["Add a room", "Set the building, floor and price"],
          ["Add a tenant", "Store contact details and address"],
          ["Make a contract", "Link the room and tenant, with a deposit"],
          ["Issue a bill", "Enter the meter reading and the system calculates"],
          ["Receive payment", "Update the balance and bill status"],
        ],
      },
    },
    design: {
      summary:
        "The contract links rooms, tenants and bills. Each bill keeps a copy of the values used when it was issued, such as the room, price and rates, so old documents stay correct even when current data changes.",
      architecture: [
        ["Screens", "Next.js App Router with React Query to load data and refresh it after saving"],
        ["Access control", "Middleware checks the JWT before every page and API that needs a login"],
        ["API", "REST Route Handlers that validate input with DTOs"],
        ["Database", "PostgreSQL through Prisma, with transactions when several tables change together"],
      ],
      erdNote: "Shows only the main tables for contracts and billing",
      api: [
        ["POST", "/api/billing", "Creates a bill and saves the meter reading in one transaction"],
        ["POST", "/api/billing/:id/pay", "Records a payment and recalculates the bill status"],
        ["GET", "/api/billing/:id/image", "Creates the invoice as an SVG file"],
        ["POST", "/api/rental/:id/bind-room", "Moves a contract to a new room and keeps the history"],
        ["POST", "/api/rental/import", "Imports contracts from an Excel file"],
      ],
      decisions: [
        {
          title: "Keep a copy of the room and price in the bill",
          why: "Tenants can move and prices can change, but an issued bill is evidence, so its values must stay the same.",
          alternative: "Read the current room and price from the contract each time a bill is opened",
          tradeoff: "Some data is repeated, in return for documents that never change afterwards",
        },
        {
          title: "Void payments instead of deleting them",
          why: "Money must be traceable, so the original entry is kept with a time and reason, and left out of the total.",
          alternative: "Delete the entry that was recorded by mistake",
          tradeoff: "Every place that adds up totals must always filter out voided entries",
        },
        {
          title: "Work out overdue status when data is read",
          why: "A bill becomes overdue with time, without anyone clicking anything. Working it out on read is always correct.",
          alternative: "Run a job every night to update the status",
          tradeoff: "Every page must call the same shared function and never read the raw status",
        },
      ],
    },
    implementation: {
      features: [
        {
          title: "A first page that starts with what needs attention",
          text: "Shows money not yet received, unpaid bills, empty rooms and current tenants. Each card opens its list.",
          frontend: "Summary cards and a 3D room map colored by payment status",
          backend: "Dashboard APIs split by topic, summarizing bills and open contracts",
        },
        {
          title: "Bills from meter readings",
          text: "Brings in the previous reading, then multiplies the units used by the set rate.",
          frontend: "Shows how the rent is calculated and previews the invoice before saving",
          backend: "Creates the meter reading and the bill in one transaction, so a failure leaves nothing half saved",
        },
        {
          title: "Moving rooms without losing history",
          text: "A contract can move to a new room while old bills still refer to the old one.",
          frontend: "The list shows which bills came from the previous room",
          backend: "Blocks rooms with an open contract, closes the old history period, opens a new one and recalculates the status of both rooms",
        },
      ],
    },
    results: {
      status:
        "The system is running online, but no figures were collected before and after its use, so this section describes the benefits expected from the design.",
      answers: [
        ["Water and electricity miscalculated", "The previous reading and shared rates come from the system; the manager enters only the new reading"],
        ["Total unpaid amount not visible", "The first page shows the amount and number of unpaid bills at once"],
        ["History unclear after a move", "Each bill remembers its room, and moves are kept in a separate history"],
      ],
      expected: [
        "Less time to finish each month's billing",
        "Faster follow-up on unpaid bills, because the ones that matter are shown first",
        "Tenants can see where the total on the invoice comes from",
      ],
    },
    lessons: {
      challenges: [
        ["Invoice images could not be created on Vercel", "The image library needed native files the server did not have. After several attempts, I switched to an SVG with the Thai font embedded and let the browser render it"],
        ["Bills became overdue on the wrong day", "The server does not run on Thai time, so the deadline is calculated directly as the end of the day in Thailand, with tests for the second before and after it"],
        ["Contract status meant different things on different pages", "The rules were moved into one file that every page uses"],
      ],
      learned: [
        "Issued documents and current data are different things and need separate designs",
        "Try the real environment early, because some problems never appear on your own machine",
      ],
      next: [
        "Separate owner and manager permissions clearly",
        "Settle the deposit against unpaid bills automatically on move-out; for now the system shows a suggested amount",
        "Extend the tests to cover payments and room moves",
      ],
    },
    role: {
      contributions: [
        ["Seeing the problem", "Listed what data one bill needs and where each piece comes from"],
        ["Setting priorities", "Built rooms, tenants and contracts first, then bills, the dashboard and reports"],
        ["Choosing an approach", "Kept copies in bills and never deleted payments, because they serve as evidence later"],
        ["Checking", "Wrote tests for due dates and invoices, and a guide for general users"],
      ],
    },
  },

  "event-registration": {
    lead: "An event registration system that shows attendees how many seats are left, and lets the organizer manage seat count and seat numbers from one page.",
    facts: [
      ["Type", "Small web application"],
      ["Category", "Events / registration"],
      ["Role", "Full-Stack Developer"],
      ["Timeline", "Aug 2026"],
    ],
    problem: {
      summary:
        "An event with limited seats needs to know at all times how many are left. With a general form, the organizer has to count, remove duplicates and arrange seats in another file.",
      who: [
        ["Attendee", "Wants to know if there is still a seat before filling in the form"],
        ["Organizer", "Has to control numbers, check for duplicates and assign seat numbers"],
      ],
      impact: [
        "More people can sign up than there are seats, because the form does not know it is full",
        "One person registers twice, so the count does not match the real number of people",
        "Seat numbers clash and nobody notices until the day of the event",
      ],
      why: "The seat count, the list of names and the seat numbers must always agree. Checking when data is saved is better than checking afterwards.",
    },
    analysis: {
      users: [
        ["Attendee", "Registers, searches and sorts the list"],
        ["Organizer", "Sets the number of seats and assigns a seat to each person"],
      ],
      functional: [
        "Register with first name, last name and phone number",
        "Show total, taken and remaining seats",
        "Search and sort the list",
        "Set the number of seats and assign seat numbers",
      ],
      rules: [
        "No more registrations once the seats are full",
        "Each phone number can register once",
        "Seat numbers cannot repeat, but may be left empty",
        "The number of seats cannot go below the number already registered",
      ],
      workflow: {
        title: "From registration to a seat",
        steps: [
          ["Check seats", "See how many are left before filling in"],
          ["Register", "Enter a name and phone number"],
          ["System check", "Says at once if it is full or the phone is taken"],
          ["Assign a seat", "The organizer enters each seat number"],
        ],
      },
    },
    design: {
      summary:
        "Only two sets of data are stored: registrations and event settings. Remaining seats are always calculated from the real count, so there are never two numbers that can disagree.",
      architecture: [
        ["Screens", "The registration and organizer pages share one React Context"],
        ["API", "Route Handlers check the data and turn errors into messages people can understand"],
        ["Database", "MongoDB through Mongoose, with unique indexes to prevent duplicates"],
      ],
      erdNote: "The two collections are not directly related, because one system serves one event",
      api: [
        ["GET", "/api/registrations", "The list with search, sorting and seat totals"],
        ["POST", "/api/registrations", "Registers, and returns 409 when full or the phone is taken"],
        ["PATCH", "/api/registrations/:id/seat", "Assigns or clears a seat number"],
        ["PATCH", "/api/settings/seats", "Changes the total number of seats"],
      ],
      decisions: [
        {
          title: "Let unique indexes stop duplicate phones and seats",
          why: "The database is the one place every request must pass, so it stops duplicates even when people click at the same time.",
          alternative: "Search first, then save",
          tradeoff: "Database error codes must be turned into messages users understand",
        },
        {
          title: "The organizer assigns seat numbers",
          why: "The first version assigned seats automatically. That was removed so the organizer can choose, which is why a seat number may be empty.",
          alternative: "Give out seat numbers in order of registration",
          tradeoff: "One more step for the organizer, in return for grouping seats as they like",
        },
      ],
    },
    implementation: {
      features: [
        {
          title: "Registration and remaining seats",
          text: "Attendees see how many seats are left before filling in, and know at once whether it worked.",
          frontend: "A short form with three fields, and a list that can be searched and sorted",
          backend: "Checks required data and seats, then saves, with separate messages for full and duplicate phone",
        },
        {
          title: "Organizer page",
          text: "See the overview, filter the list quickly and edit seat numbers in the table.",
          frontend: "Shows the latest registrations and the booking trend",
          backend: "When a seat number is taken, it says who is using it",
        },
      ],
    },
    results: {
      status:
        "This is a small project with no data from a real event yet, so this section describes the benefits expected from the design.",
      answers: [
        ["Not knowing if seats are full", "Shows the remaining count, calculated from the real list"],
        ["Duplicate registration", "The same phone number cannot register again"],
        ["Seat numbers clash", "The database refuses a repeated number and the page says who has it"],
      ],
    },
    lessons: {
      challenges: [
        ["Several empty seats clashed with the unique index", "The index was made sparse and unassigned values are really removed, so only people with a number are checked"],
      ],
      learned: [
        "An error message that states the cause lets the organizer fix the problem without searching further",
      ],
      next: [
        "Check seats and save in one step, to cover the last seat being booked by two people at once",
        "Add a login for organizers",
        "Support several events in one system",
      ],
    },
  },

  shipment: {
    lead: "A shipment job system that keeps the customer, driver, vehicle, ordered stops and costs in one job, to show both the route and the cost of each trip.",
    facts: [
      ["Type", "Internal web application"],
      ["Category", "Logistics / transport"],
      ["Role", "Full-Stack Developer"],
      ["Timeline", "Since Mar 2026, still in development"],
    ],
    problem: {
      summary:
        "One trip has several stops and several costs. Storing only the origin and destination cannot tell which stop the goods have reached or what the trip cost.",
      who: [
        ["Trip planner", "Matches jobs, drivers and vehicles, and puts the stops in order"],
        ["Cost controller", "Needs the fuel, toll and labor cost of each job"],
      ],
      impact: [
        "The order of stops gets mixed up when it is passed on in messages",
        "Costs are kept in different places, so linking them back to a job is hard",
        "Customer, driver and vehicle details are typed again for every job",
      ],
      why: "Master data is reused on every trip, while stops and costs belong to a single job. Separating the two clearly makes jobs quick to create and lets costs be summed up per job.",
    },
    analysis: {
      users: [
        ["Trip planner", "Creates jobs and sets the driver, vehicle and stops"],
        ["Master data keeper", "Manages customers, drivers, vehicles and locations"],
      ],
      functional: [
        "Manage customers, drivers, vehicles and locations",
        "Create a job with several stops and costs",
        "Track the status of the job and of each stop",
      ],
      rules: [
        "Job numbers, license plates and driving license numbers cannot repeat",
        "A job needs a customer, an origin and a destination; the driver and vehicle can be set later",
        "Every stop needs a sequence and a location",
      ],
      workflow: {
        title: "Status of a job",
        steps: [
          ["Pending", "The job is created with its route"],
          ["Confirmed", "A driver and vehicle are assigned"],
          ["In transit", "Each stop has its own status"],
          ["Delivered", "Delivery time and costs are recorded"],
        ],
      },
    },
    design: {
      summary:
        "Master data is separate from jobs, and stops and costs are items inside a job. Each stop keeps its own sequence, status, arrival time and completion time.",
      architecture: [
        ["Screens", "Next.js App Router with React Query"],
        ["API", "REST split by data type, with one job validator shared by create and edit"],
        ["Database", "PostgreSQL through Prisma, run locally with Docker Compose"],
      ],
      erdNote: "Shows the main relationships. A job also refers directly to its driver, origin and destination",
      api: [
        ["GET", "/api/shipment", "Lists jobs with their ordered stops and costs"],
        ["POST", "/api/shipment", "Creates a job and its items in one request"],
        ["PATCH", "/api/shipment/:id", "Changes only the fields that are sent"],
        ["DELETE", "/api/shipment/:id", "Deletes a job and its items in one transaction"],
      ],
      decisions: [
        {
          title: "Create a job with its stops and costs in one request",
          why: "A job without all its stops cannot be used. Saving everything together never leaves half a job behind.",
          alternative: "Create the job first, then add each stop through another API",
          tradeoff: "When stops are edited, the whole set of items is written again",
        },
        {
          title: "Use one validator for create and edit",
          why: "Job rules live in one place. Edit mode differs only in not requiring every field.",
          alternative: "Write separate checks in each API",
          tradeoff: "The validator must tell a field that was not sent from one that is meant to be cleared",
        },
      ],
    },
    implementation: {
      features: [
        {
          title: "Jobs and stops",
          text: "See the route in order together with the costs of the job on one page.",
          frontend: "The job form can add several stops, and picks the customer, driver and vehicle from master data",
          backend: "Always returns stops in order, and only accepts allowed values for status and cost type",
        },
        {
          title: "Master data",
          text: "Customers, drivers, vehicles and locations are stored once and used in every job.",
          frontend: "A separate page for each type of data",
          backend: "Full CRUD APIs for every type, with unique constraints on values that cannot repeat",
        },
      ],
    },
    results: {
      status:
        "The project is still in development and not in real use yet, so this section describes the benefits expected from the design.",
      answers: [
        ["Order of stops mixed up", "Every stop has a number and is shown in the same order on every page"],
        ["Cost per job unknown", "Every type of cost is linked to the job"],
        ["Typing the same data again", "Pick from master data instead of typing"],
      ],
    },
    lessons: {
      challenges: [
        ["Editing some fields without erasing the rest", "A field that was not sent is separated from one sent as null. The first stays the same, the second is cleared"],
      ],
      learned: [
        "Separating master data from job data from the start made the job form much shorter",
      ],
      next: [
        "Finish the login system and user permissions",
        "Keep the history of stops when a route is edited, instead of writing the whole set again",
        "Add automated tests for creating and editing jobs",
      ],
    },
  },
};

export function inEnglish(study) {
  const en = study && ENGLISH[study.slug];
  if (!en) return study;
  const { erdNote, ...design } = en.design ?? {};
  const features = en.implementation?.features?.map((feature, i) => ({
    ...feature,
    image: study.implementation?.features?.[i]?.image,
  }));
  return {
    ...study,
    ...en,
    design: en.design && {
      ...design,
      erd: study.design?.erd && { ...study.design.erd, note: erdNote },
    },
    implementation: en.implementation && { ...en.implementation, features },
  };
}
