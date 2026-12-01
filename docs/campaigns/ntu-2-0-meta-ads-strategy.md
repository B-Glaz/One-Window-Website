# NTU 2.0 Meta Ads strategy

Flight: 1–12 December 2026  
Event dates: 11–12 December 2026  
Location: Hyderabad  
Total media budget: ₹10,000–₹15,000  
Destination: `/events/ntu-2-0`  
Primary optimization event: accepted website registration  

## Objective

Generate accepted, contactable registrations for either NTU 2.0 session and convert them into confirmed attendees through fast WhatsApp and call follow-up.

Meta-reported leads are not the final success metric. The campaign should be judged by:

1. Accepted registrations
2. Cost per accepted registration
3. Contact rate
4. Confirmation rate
5. Attendance rate

## Account structure

Keep the account consolidated so the budget can produce usable learning.

```text
Campaign: META_Leads_NTU20_Hyderabad_Dec2026
Objective: Leads
Conversion location: Website
Optimization: Accepted registration / Lead event
Attribution: Use the account's verified standard setting; report website records separately

├── Ad set 01: Hyderabad_Students_16-24
│   ├── Ad A: Direct access
│   ├── Ad B: Decision clarity
│   └── Ad D: NTU 2.0 returns
│
└── Ad set 02: Hyderabad_Parents_35-55
    ├── Ad C: Parent decision
    ├── Ad A-parent: Direct access
    └── Ad D-parent: NTU 2.0 returns
```

Do not create separate campaigns for placements, devices, genders, dates or each creative. Do not add a third audience unless one of the two core groups cannot spend or produces clearly poor-quality registrations.

### Retargeting

Create a separate retargeting ad set only when the combined warm audience is large enough to deliver without extreme frequency. Warm audiences can include:

- NTU 2.0 landing-page visitors who have not registered
- Instagram/Facebook engagers
- 50%+ viewers of event videos
- Form starters who did not complete, if the event is available and consent-compliant

Exclude accepted registrants from prospecting and retargeting. If the warm pool is too small, keep the retargeting budget inside prospecting.

## Targeting

### Shared settings

- Geography: Hyderabad plus a practical travel radius around the confirmed venue
- Location presence: people living in or recently in the selected area, reviewed against Meta's currently available options
- Placements: Advantage+ placements
- Languages: do not restrict unless delivery data shows a genuine need
- Device: all eligible mobile devices
- Detailed targeting expansion: broad; creative carries the audience signal

### Student ad set

- Age: 16–24, subject to Meta's currently available youth-targeting restrictions
- Creative identity signals: “Hyderabad students,” “Class 11–12,” “undergraduates,” “planning to study abroad”
- Avoid stacked interests and narrow combinations

### Parent ad set

- Age: 35–55
- Creative identity signals: “Parents planning international education,” “a university decision deserves more than a brochure”
- Do not assume every parent has education interests recorded in Meta

### Audiences not available at launch

- Customer lookalikes: no clean eligible source list has been confirmed
- Attendee lookalikes: source size and consent are unconfirmed
- Partnership-ad audiences: no approved school, counsellor, alumni or creator handle has been confirmed for paid partnership access

## Budget and pacing

### Recommended ₹15,000 plan

| Date | Daily budget | Purpose |
|---|---:|---|
| 1–3 Dec | ₹1,125/day | Establish delivery and compare student/parent response |
| 4–6 Dec | ₹1,275/day | Shift toward stronger creative and audience |
| 7–8 Dec | ₹1,350/day | Add warm retargeting if the audience qualifies |
| 9–10 Dec | ₹1,650/day | Conversion push with genuine date urgency |
| 11 Dec | ₹1,200 | Promote the remaining eligible session only |
| 12 Dec | ₹600 maximum | Run only until the operational registration cutoff |

Total: ₹15,000.

### Minimum ₹10,000 plan

| Date | Daily budget | Purpose |
|---|---:|---|
| 1–3 Dec | ₹750/day | Establish delivery and compare response |
| 4–6 Dec | ₹850/day | Concentrate on stronger combinations |
| 7–8 Dec | ₹900/day | Conditional retargeting |
| 9–10 Dec | ₹1,100/day | Conversion push |
| 11 Dec | ₹800 | Remaining-session promotion |
| 12 Dec | ₹400 maximum | Run only until cutoff |

Total: ₹10,000.

Use campaign budget optimization only if both ad sets have enough room to deliver and Meta is not starving one audience. If parent delivery disappears despite strong lead quality, move temporarily to ad-set budgets with a 60% student / 40% parent starting split.

Do not increase any daily budget by more than approximately 20% during normal optimization. The planned date-based changes above should be scheduled from launch where Meta supports it, rather than applied as reactive daily edits.

## Creative plan

The first test is concept, not colour, button text or minor copy changes.

### Concept A — direct access

- Audience: students, with a parent adaptation
- Hook: **What would you ask NTU if you had the room?**
- Visual: direct-to-camera question or native Notes/DM-style static
- Message: official NTU delegates, Hyderabad, focused questions
- CTA: Reserve your free seat

### Concept B — decision clarity

- Audience: students
- Hook: **Still comparing courses, countries and career paths?**
- Visual: split-screen of scattered tabs versus one focused conversation
- Message: replace scattered research with direct context
- CTA: Choose your session

### Concept C — parent confidence

- Audience: parents
- Hook: **A university decision deserves more than a brochure.**
- Visual: parent/student conversation or clean question-led static
- Message: ask the questions your family needs answered
- CTA: Register free

### Concept D — event return

- Audience: both
- Hook: **The conversation is back: NTU 2.0**
- Visual: approved first-edition media if available; otherwise distinctive event typography
- Message: second edition, two dates, more room for questions
- CTA: View sessions

### Formats

For each validated concept:

- 1080×1920 vertical for Reels and Stories
- 1080×1080 square for Feed
- 15–20 second vertical video only when a real delegate, counsellor or first-edition clip is available
- Captions on all video
- Hook, Hyderabad and 11–12 December visible immediately

Start with fast native-looking statics. Produce video versions only for concepts that earn accepted registrations or have inherently strong real footage.

## Ad-to-page continuity

Every ad must match the landing page:

- Ad promise: Ask NTU directly
- Page headline: Ask NTU directly. Leave with a clearer next step.
- Ad scarcity: Limited seats
- Page scarcity: Limited seats
- Ad dates: 11–12 December
- Page dates: 11–12 December
- Ad action: choose a session and register
- Page action: session selection inside the form

Do not send ads to the events directory or homepage.

## Tracking specification

### Required browser events

- `PageView`: all pages
- `ViewContent`: NTU 2.0 landing page
- `Lead`: only after the server accepts and persists the registration

### Recommended event parameters

- `content_name: ntu_2_0`
- `content_category: event`
- `event_session: 2026-12-11 | 2026-12-12`
- campaign UTM values

Do not send names, email addresses, phone numbers, questions or other personal data in URLs, event parameters or browser logs.

### UTM template

```text
utm_source=meta
utm_medium=paid_social
utm_campaign=ntu_2_0_hyderabad_dec_2026
utm_content={{ad.name}}
utm_term={{adset.name}}
```

Use Meta's dynamic parameters where supported, but test the final URL from an actual ad preview.

### Conversion API

Use browser Pixel plus server-side CAPI with the same event ID for deduplication. The server-side `Lead` should fire only after accepted persistence. Tracking configuration is a launch blocker until a real test registration appears once—not twice—in Events Manager and in the website lead records.

## Optimization schedule

### 1–3 December: delivery and integrity

- Confirm spend, impressions, clicks and accepted registrations are flowing.
- Verify each ad opens correctly in Instagram's in-app browser.
- Do not pause an ad after only a few clicks.
- Investigate any mismatch between Meta Lead events and accepted website registrations.

### 4–6 December: quality

- Compare student versus parent contact and confirmation rates.
- Shift budget toward ads producing contactable registrations, not the cheapest clicks.
- Replace a creative only when the evidence indicates a weak concept or poor lead quality.
- Turn objections collected by WhatsApp/calls into the next creative.

### 7–8 December: warm conversion

- Launch retargeting only if audience size supports delivery.
- Use FAQ, session choice and objection-handling ads.
- Exclude accepted registrants.
- Monitor retargeting frequency closely.

### 9–10 December: urgency

- Run the best student and parent concepts.
- Use “Registration closing soon” only if a real operational cutoff is set.
- Use “Limited seats” without inventing remaining-seat numbers.
- Review session balance morning and evening.

### 11–12 December: session control

- Stop promoting a session when registrations can no longer be processed or accommodated.
- After session one, promote only session two with approved same-day proof if available.
- Stop all campaigns at the final registration cutoff; do not let Meta continue taking unusable leads.

## Decision rules

Because target cost per confirmed registration and historical conversion data are missing, fixed rupee kill thresholds would be invented. Use these evidence gates:

- **HOLD:** spend and leads are flowing, tracking reconciles, and sample size is still small.
- **FIX:** landing-page errors, broken UTMs, duplicate/missing Lead events or poor mobile experience.
- **TEST:** a new hook or concept based on a specific observed objection.
- **INVESTIGATE:** Meta shows leads that do not exist as accepted website registrations.

Creative diagnosis:

- Low reach/high CPM: audience may be too narrow or creative quality weak.
- Reach but weak CTR: hook or visual is not stopping the right people.
- Clicks but weak accepted-registration rate: message-to-page mismatch or form friction.
- Registrations but weak contact rate: low-quality traffic, invalid details or slow follow-up.
- Contactable leads but weak confirmation: offer, timing, venue information or follow-up script needs work.

Never pause a functioning ad without a replacement ready unless tracking or policy compliance is at risk.

## Ads Manager build checklist

- [ ] Business Manager and ad account access confirmed
- [ ] Payment method and account limits checked
- [ ] Domain verified
- [ ] Meta Pixel installed
- [ ] CAPI implemented and deduplicated
- [ ] `Lead` fires only after accepted persistence
- [ ] Test registration reconciled across Events Manager and website records
- [ ] Landing page deployed and tested in Instagram in-app browser
- [ ] Privacy policy accessible
- [ ] Student and parent ad sets built
- [ ] Recent registrants excluded
- [ ] 1:1 and 9:16 assets loaded
- [ ] Dynamic UTM template tested
- [ ] Campaign start, end and timezone verified
- [ ] WhatsApp/call owner ready before launch
- [ ] Final venue, times and operational registration cutoff approved

## Facts, hypotheses and missing data

### Facts

- The event runs in Hyderabad on 11–12 December 2026.
- It is free, has limited seats and offers two session choices.
- Primary audiences are Class 11–12 students and undergraduates; parents are a separate decision audience.
- The approved media budget range is ₹10,000–₹15,000.
- The website landing page and accepted-registration flow exist.

### Hypotheses to test

- Direct access to official NTU delegates will outperform generic study-abroad messaging.
- Student creative will generate more volume; parent creative may generate higher confirmation quality.
- Native question-led statics will outperform a dense promotional poster.
- Partner and organic engagement audiences will provide efficient retargeting late in the flight.

### MISSING

- Target cost per accepted or confirmed registration
- Historical Meta campaign performance
- Meta Pixel and CAPI verification status
- Current landing-page conversion rate
- Exact venue, session times and registration cutoff
- Confirmed WhatsApp/call response SLA and owner
- Approved delegate identities and media
- Approved first-edition event assets
- Existing custom-audience and consent status
- Current Meta account, billing and domain-verification status
