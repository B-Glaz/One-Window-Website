# NTU 2.0 final campaign execution pack

Campaign: Coffee Chat with NTU  
Event: 11–12 December 2026  
Location: Hyderabad  
Paid media budget: ₹15,000, entirely for Meta advertising  
In-house work: creative production, organic social, email, WhatsApp, calls and partner outreach  
Landing page: `/events/ntu-2-0`

## Final information required

Replace these before sending confirmation messages:

- `[SESSION TIME]`
- `[VENUE]`
- `[PUBLIC URL]`
- `[PHONE]`

The event artwork can launch before time and venue are public because the registration page already states that confirmation and venue details will be shared directly.

## 1. Launch flyer and caption

### Flyer copy

**Coffee Chat with NTU**

Meet official NTU delegates in Hyderabad.

Ask about:

- Programmes and academic fit
- Applications and preparation
- Student life in Singapore
- Careers and the next step

**Friday, 11 December or Saturday, 12 December**

Free registration · Limited seats  
Choose one session  
`[PUBLIC URL]`

One Window

### Instagram launch caption

Coffee Chat with NTU returns to Hyderabad.

On 11 and 12 December, students and parents can meet official NTU delegates and ask about programmes, applications, student life, careers and the decisions that are still unclear.

Choose one session. Bring the question you want answered.

Registration is free, with limited seats.

Register: [PUBLIC URL]

#NTU #StudyInSingapore #StudyAbroad #HyderabadStudents #OneWindow

### LinkedIn launch caption

One Window is hosting Coffee Chat with NTU in Hyderabad on 11 and 12 December.

The event is designed for students and parents who want a focused conversation with official NTU delegates about programmes, applications, student life and career considerations.

Participants can choose one of two sessions. Registration is free, with limited seats.

Schools, colleges and counsellors are welcome to share the registration link with relevant students: [PUBLIC URL]

## 2. Meta Ads setup

### Campaign structure

```text
Campaign: META_Leads_NTU20_Hyderabad_Dec2026
Objective: Leads
Conversion location: Website
Optimization event: Accepted registration
Budget: ₹15,000 lifetime

Ad set 1: Hyderabad_Students_16-24
Ad set 2: Hyderabad_Parents_35-55
Retargeting: Add from 7 December only if the warm audience can deliver
```

### Targeting

Student ad set:

- Hyderabad and a practical travel radius around the final venue
- Ages 16–24, subject to Meta’s youth-targeting restrictions
- Advantage+ placements
- Broad targeting; student-specific creative carries the signal

Parent ad set:

- Same geography
- Ages 35–55
- Advantage+ placements
- Broad targeting; parent-specific creative carries the signal

Exclude:

- Accepted event registrants
- One Window team members where possible
- Website visitors to unrelated careers or employment pages

### Budget schedule

| Date | Daily budget | Campaign work |
|---|---:|---|
| 1–3 Dec | ₹1,000/day | Launch and compare student/parent delivery |
| 4–6 Dec | ₹1,200/day | Move spend toward contactable registrations |
| 7–8 Dec | ₹1,400/day | Add retargeting if the audience is viable |
| 9–10 Dec | ₹2,000/day | Use genuine event-date urgency |
| 11 Dec | ₹1,600 maximum | Promote 12 December only, then stop at cutoff |

Total: ₹15,000.

Retargeting is not an additional cost. If the audience is too small, its planned share stays in the best prospecting ad set.

### Ads to launch

#### Ad A: Direct question

Creative: Day 1  
Audience: Students

Primary text:

You have probably read the course pages. The useful questions usually come later.

Meet official NTU delegates in Hyderabad and ask about programmes, applications, student life, careers or the decision you are still working through.

Choose 11 or 12 December. Registration is free and seats are limited.

Headline: Ask NTU in Hyderabad  
Description: Choose your session  
CTA: Sign Up

Hypothesis: Direct-question creative beats the parent-style control on accepted-registration rate in the student ad set.

#### Ad B: Clearer next step

Creative: Day 3  
Audience: Students

Primary text:

Course lists can tell you what is available. A conversation can help you work out what to ask next.

Join Coffee Chat with NTU in Hyderabad. Bring your questions about academic fit, applications, life in Singapore and what comes after graduation.

Headline: Coffee Chat with NTU  
Description: Free registration  
CTA: Sign Up

Hypothesis: The clarity angle beats Ad A on click-through rate without lowering accepted-registration quality.

#### Ad C: Parent conversation

Creative: Day 4  
Audience: Parents

Primary text:

A brochure rarely answers the question a family is actually discussing.

Coffee Chat with NTU gives students and parents time to ask official delegates about programmes, applications, student life and career considerations.

Headline: A conversation for families  
Description: 11–12 December  
CTA: Sign Up

Hypothesis: Parent-specific copy produces a higher contact and confirmation rate than generic event copy.

#### Ad D: Two sessions

Creative: Day 6  
Audience: Both ad sets

Primary text:

Friday or Saturday?

Choose the session that works for you and send us the question you would most like answered. We will contact you with confirmation and venue details.

Headline: Choose your NTU session  
Description: Hyderabad · In person  
CTA: Sign Up

Hypothesis: Date-led creative increases accepted registrations from people who previously visited the page.

#### Ad E: Warm reminder

Creative: Day 9  
Audience: Retargeting

Primary text:

Coffee Chat with NTU is this week.

If you want to ask official NTU delegates about programmes, applications, student life or careers, choose your session while registration remains open.

Headline: Registration closing soon  
Description: Limited seats  
CTA: Sign Up

Use only while registration is genuinely open.

### Meta tracking

- Pixel `PageView` on all pages
- `ViewContent` on the NTU 2.0 page
- `Lead` only after the server accepts and persists the registration
- Pixel and CAPI use the same event ID for deduplication
- Do not send names, email addresses, phone numbers or submitted questions in URLs or browser events

UTM:

```text
utm_source=meta
utm_medium=paid_social
utm_campaign=ntu_2_0_hyderabad_dec_2026
utm_content={{ad.name}}
utm_term={{adset.name}}
```

### Daily Ads Manager decision

Check in this order:

1. Spend and delivery
2. Accepted registrations
3. Cost per accepted registration
4. Contact and confirmation rate
5. Creative frequency and CTR
6. Landing-page or tracking errors

Do not pause an ad after a handful of clicks. A cheap click is not useful when the lead cannot be contacted.

## 3. WhatsApp schedule

Do not message the same unregistered person every day. Use the daily message as the day’s approved copy for the correct segment.

Recommended contact frequency:

- Unregistered prospects: 1 December, 6 December and 9 or 10 December
- Partners: 1 December and 9 December
- Registrants: receipt, confirmation, 24-hour reminder and day-of reminder

### 1 December: launch

Hi [First name], One Window is hosting Coffee Chat with NTU in Hyderabad on 11 and 12 December.

Students and parents can meet official NTU delegates and ask about programmes, applications, student life or careers.

Choose one session here: [PUBLIC URL]

Registration is free, with limited seats.

### 2 December: question prompt

If you could ask NTU one question, what would it be?

You can bring that question to Coffee Chat with NTU in Hyderabad on 11 or 12 December.

Details and registration: [PUBLIC URL]

### 3 December: student message

Hi [First name], Coffee Chat with NTU is for students who want better context before making a university decision.

You can ask official delegates about programmes, applications, life in Singapore and careers.

Choose 11 or 12 December: [PUBLIC URL]

### 4 December: parent message

Hi [First name], One Window is hosting an in-person conversation with NTU for students and parents.

It is a chance to ask official delegates about academic fit, applications, student life and career considerations.

Register for 11 or 12 December: [PUBLIC URL]

### 5 December: questions message

Five useful questions to bring to NTU:

1. How should a student compare programmes?
2. What preparation matters before applying?
3. What should students know about life in Singapore?
4. How can students connect academics with career plans?
5. What should I look at next?

Coffee Chat with NTU: [PUBLIC URL]

### 6 December: choose the date

Friday, 11 December or Saturday, 12 December?

Coffee Chat with NTU has two session options in Hyderabad. Choose the date that works for you when you register.

[PUBLIC URL]

### 7 December: what to expect

Coffee Chat with NTU is a focused in-person conversation.

Meet official delegates, ask your question and leave with better context for the next decision.

Register here: [PUBLIC URL]

### 8 December: FAQ

Coffee Chat with NTU FAQ:

• Registration is free  
• Students and parents can attend  
• Choose one session  
• Confirmed attendees receive venue details directly

Register: [PUBLIC URL]

### 9 December: this week

Coffee Chat with NTU is this week.

If the event has been sitting in your saved messages, choose your session while registration remains open.

[PUBLIC URL]

### 10 December: final public reminder

Registration for Coffee Chat with NTU is closing soon.

Meet official NTU delegates in Hyderabad on 11 or 12 December. Choose one session and tell us what you would most like to ask.

[PUBLIC URL]

### 11 December: session one and session two availability

Coffee Chat with NTU begins today.

Registered for today? Please check your confirmation message for the time and venue.

Registration for 12 December remains open only while the event team confirms availability: [PUBLIC URL]

### Registration received

Hi [First name], we have received your registration for Coffee Chat with NTU on [SELECTED DATE].

Our team will confirm your place and share the venue details shortly. If there is one question you definitely want answered, reply here and tell us.

One Window

### Confirmed attendee

Hi [First name], your place for Coffee Chat with NTU is confirmed.

Date: [SELECTED DATE]  
Time: [SESSION TIME]  
Venue: [VENUE]

Please arrive 15 minutes early. If your plans change, reply here so we can update the event team.

### 24-hour reminder

Hi [First name], a quick reminder that Coffee Chat with NTU is tomorrow.

Time: [SESSION TIME]  
Venue: [VENUE]

Bring the question you most want to ask. Please reply YES so we know you are joining us.

### Day-of reminder

Hi [First name], we look forward to seeing you at Coffee Chat with NTU today.

Time: [SESSION TIME]  
Venue: [VENUE]

Please arrive 15 minutes early. Safe travels.

## 4. Instagram and LinkedIn calendar

### 1 December: Launch

Instagram:

Coffee Chat with NTU returns to Hyderabad.

Meet official NTU delegates on 11 or 12 December and ask about programmes, applications, student life, careers and the decision you are still working through.

Registration is free, with limited seats.

Register: [PUBLIC URL]

LinkedIn:

One Window is hosting Coffee Chat with NTU in Hyderabad on 11 and 12 December.

Students and parents can join a focused conversation with official NTU delegates about programmes, applications, student life and career considerations.

Schools, colleges and counsellors are welcome to share the registration link with relevant students: [PUBLIC URL]

### 2 December: The question

Instagram:

If you had the room, what would you ask NTU?

Write it down. Bring it to Coffee Chat with NTU on 11 or 12 December.

[PUBLIC URL]

LinkedIn:

Good university decisions often begin with a better question.

Coffee Chat with NTU gives students and parents a place to ask official delegates about academic fit, applications, campus life and careers.

The event takes place in Hyderabad on 11 and 12 December: [PUBLIC URL]

### 3 December: Student clarity

Instagram:

You do not need to arrive with every answer.

Come with the question that keeps returning: which programme fits, what preparation matters, or what life in Singapore is actually like.

Coffee Chat with NTU: [PUBLIC URL]

LinkedIn:

Course pages are useful. Students often need context around them.

Coffee Chat with NTU is designed to help students ask focused questions and understand what to examine next.

Registration: [PUBLIC URL]

### 4 December: Parents

Instagram:

Parents often carry a different set of questions: fit, adjustment, preparation and what comes after graduation.

Coffee Chat with NTU is open to students and parents.

[PUBLIC URL]

LinkedIn:

University planning is usually a family decision.

On 11 and 12 December, parents can join students in Hyderabad for a focused conversation with official NTU delegates.

Details: [PUBLIC URL]

### 5 December: Five questions

Instagram:

Five questions worth bringing to NTU:

1. How should I compare programmes?
2. What preparation matters before applying?
3. What should I know about student life in Singapore?
4. How should I connect academics and careers?
5. What should I look at next?

Save this post for Coffee Chat with NTU.

LinkedIn:

Students often benefit more from a prepared question than another general presentation.

We have shared five prompts they can use before Coffee Chat with NTU. Schools and counsellors are welcome to share them with students preparing for the event.

[PUBLIC URL]

### 6 December: Two sessions

Instagram:

Friday or Saturday?

Choose 11 or 12 December when you register for Coffee Chat with NTU in Hyderabad.

[PUBLIC URL]

LinkedIn:

Coffee Chat with NTU offers two Hyderabad sessions: Friday, 11 December and Saturday, 12 December.

Participants select one date during registration. Confirmation and venue details are shared directly.

[PUBLIC URL]

### 7 December: What to expect

Instagram:

One focused room. Official NTU delegates. Your question.

That is the format for Coffee Chat with NTU.

[PUBLIC URL]

LinkedIn:

Coffee Chat with NTU is designed as a focused conversation rather than a broad education fair.

Students and parents can ask about programmes, applications, student life and careers in a more useful setting.

[PUBLIC URL]

### 8 December: FAQ

Instagram:

Is it free? Yes.  
Can parents attend? Yes.  
Do I attend both days? Choose one session.  
Where is it? Confirmed attendees receive the Hyderabad venue directly.

[PUBLIC URL]

LinkedIn:

Coffee Chat with NTU is free to register, open to students and parents, and offered across two dates.

Participants choose one session. The One Window team shares confirmation and venue details directly.

[PUBLIC URL]

### 9 December: This week

Instagram:

Coffee Chat with NTU is this week.

Choose your session while registration remains open.

[PUBLIC URL]

LinkedIn:

Coffee Chat with NTU takes place this week in Hyderabad.

Registration remains open while seats are available. Schools, colleges and counsellors can still share the link with relevant students.

[PUBLIC URL]

### 10 December: Closing soon

Instagram:

Registration is closing soon.

Meet official NTU delegates in Hyderabad on 11 or 12 December. Choose one session and bring one good question.

[PUBLIC URL]

LinkedIn:

Final registration reminder for Coffee Chat with NTU.

The two-session event begins tomorrow in Hyderabad. Registered attendees will receive confirmation and venue details directly.

[PUBLIC URL]

### 11 December: Event begins

Instagram:

Coffee Chat with NTU begins today.

Registered for the 11 December session? Check your confirmation message for the time and venue.

Saturday registration remains open only while availability is confirmed.

LinkedIn:

The first Coffee Chat with NTU session takes place today in Hyderabad.

We look forward to welcoming the registered students and parents. Availability for 12 December will be communicated through the registration page.

## 5. Follow-up call scripts

### New registration call

Hello, may I speak with [First name]?

Hi [First name], this is [Caller] from One Window. You registered for Coffee Chat with NTU on [SELECTED DATE]. Is this a good time for a quick confirmation?

I have your preferred date as [SELECTED DATE]. Are you planning to attend?

If yes:

Great. I will mark you as confirmed. The session is at [SESSION TIME] at [VENUE]. Please arrive 15 minutes early.

Before I let you go, what is the main question you hope to ask the NTU delegates?

Thank you. We will send the details on WhatsApp as well.

If unsure:

That is fine. What are you still deciding: the date, travel, whether the event is relevant, or something else?

Respond to the actual concern. Do not pressure the person.

I can keep the registration pending until [CONFIRMATION DEADLINE]. Would you like the details on WhatsApp?

### Parent call

Hello, may I speak with [Parent name]?

Hi, this is [Caller] from One Window. You registered for Coffee Chat with NTU on [SELECTED DATE]. I am calling to confirm the session and answer any practical questions.

Will you attend with the student, or will the student attend independently?

What would make the conversation most useful for your family?

Confirm the date, time, venue and arrival guidance. Record the question in the lead notes.

### No-response call

Hello [First name], this is [Caller] from One Window.

I am following up on your Coffee Chat with NTU registration for [SELECTED DATE]. We have not been able to confirm your attendance yet.

Would you like us to keep your place for that session?

If yes, confirm details. If no, thank them and release the place. If they need the other date, update the session only after checking availability.

### Day-before confirmation call

Hi [First name], this is [Caller] from One Window. I am calling to confirm that we will see you tomorrow for Coffee Chat with NTU.

The session begins at [SESSION TIME] at [VENUE]. Please arrive 15 minutes early.

Are you still able to attend?

If yes: Great. We look forward to seeing you.  
If no: Thank you for letting us know. I will update the event team.

### Missed-event call

Hi [First name], this is [Caller] from One Window.

We missed you at Coffee Chat with NTU today. I wanted to check that everything is okay.

If you were registered for 11 December and the 12 December session still has approved availability, offer the alternative. Otherwise, do not promise another seat.

Would you like the One Window team to contact you separately about your study plans?

### Post-event call

Hi [First name], this is [Caller] from One Window. Thank you for joining Coffee Chat with NTU.

Was there one answer or part of the conversation that was especially useful?

Is there anything you are still trying to work out about your study plans?

If they request support, arrange the appropriate consultation. Do not imply an NTU admissions advantage.

## 6. Lead tracking sheet

Track:

- Registration reference
- Full name
- Phone and email
- Student or parent
- Education level
- Selected session
- Source, medium, campaign and creative
- Question submitted
- WhatsApp delivered
- First call attempted
- Contact made
- Attendance confirmed
- Reminder sent
- Attended
- Consultation requested
- Owner and last-contact time

## 7. Daily operating rhythm

### Morning

- Check landing page and registration endpoint
- Reconcile accepted registrations with Meta Lead events
- Review session balance
- Contact unconfirmed registrations
- Publish the day’s social post

### Midday

- Review spend, cost per accepted registration and lead quality
- Reply to comments and DMs
- Follow up with school and college partners
- Record objections for future creative

### Evening

- Complete the second call block
- Send confirmations and reminders
- Update attendance status
- Prepare the next day’s assets

## 8. Final launch checklist

- [ ] Public landing-page URL live
- [ ] Actual One Window logo used on every creative
- [ ] No generated faces or unofficial university crest
- [ ] Event dates and Hyderabad visible
- [ ] “Limited seats” used without an invented count
- [ ] Pixel and CAPI Lead event tested once
- [ ] Accepted registration stored before Lead fires
- [ ] UTM values tested from an actual Meta preview
- [ ] WhatsApp and call owner assigned
- [ ] Venue and session time ready for confirmation messages
- [ ] Privacy policy accessible
- [ ] Recent registrants excluded from ads
- [ ] 12 December campaign cutoff scheduled

## Facts, hypotheses and missing data

### Facts

- The event is in Hyderabad on 11 and 12 December 2026.
- It is free, uses limited seating and offers two session choices.
- Official NTU delegates are the central event proof.
- The paid media budget is ₹15,000 and all non-media work is in-house.

### Hypotheses

- Student question-led creative will drive the most accepted registrations.
- Parent-specific creative will produce fewer but more confirmable registrations.
- The date-choice creative will work best for retargeting.

### Missing

- Session times
- Exact venue
- Public deployed URL
- Historical Meta cost per accepted registration
- Pixel and CAPI verification status
- Approved delegate names or first-edition media
