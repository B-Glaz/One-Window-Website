# Semantic country content framework

Use this framework for every country page. It defines how to understand and structure content without forcing countries into the same outline.

## Primary rule

Read and understand the content before deciding its layout.

Content must be grouped by meaning, subject, hierarchy, and reading flow. Never create sections merely because the source contains a blank line, new paragraph, short sentence, capitalized words, Markdown symbols, colon, numbered line, or repeated visual pattern.

Formatting is evidence, not authority. Context determines structure.

## Adapt to the country

Every country may have different priorities, depth, terminology, and source structure. Do not require every page to contain the same sections or follow the same order.

The page structure must emerge from that country’s content. One country may need detailed visa information, while another may emphasize scholarships, pathways, language requirements, regional universities, or post-study work.

Examples are illustrations, not mandatory templates or hard-coded heading names.

## Semantic content roles

Classify each source segment before selecting a component:

- **Major topic:** introduces a genuinely new subject.
- **Subtopic:** explains one part of the current topic.
- **Continuation:** adds detail to the preceding idea.
- **Introduction:** prepares the reader for what follows.
- **List:** parallel items answering the same prompt.
- **Fact set:** repeated label-value information.
- **Process:** ordered steps where sequence matters.
- **Comparison:** alternatives evaluated using shared criteria.
- **Note:** a qualification, exception, warning, or supporting detail.
- **FAQ:** a question paired with its answer.
- **CTA:** an action connected to the current decision point.

## When to start a new section

Start a new section only when the content introduces a distinct subject that can stand on its own in navigation or reading flow.

Before splitting, ask:

1. Does this answer a different student question?
2. Does it serve a different decision purpose?
3. Does separation improve comprehension rather than merely create another card?
4. Can it be understood without relying on the previous section?

If most answers are no, keep the content together.

## When content belongs together

Keep content in one semantic section when it shares a subject or dependency:

- A heading and the paragraphs that explain it
- An introduction and the list or table it introduces
- A numbered point and its supporting explanation
- A subsection title and its details
- A question and its answer
- A process title and its steps
- A category label and its items
- Related alternatives that must be compared together
- A requirement and the evidence needed to satisfy it

Blank space in the source never overrides these relationships.

## Required reading order

Preserve semantic adjacency:

1. Topic or subsection title
2. Introductory explanation, if present
3. Supporting list, facts, table, or steps
4. Qualification or note, if present
5. Next related subsection

Never render several titles first and place all their descriptions afterward. Each title must remain directly attached to the content it governs.

## Lists

Use a list when items are parallel and answer the same prompt, such as documents, requirements, courses, occupations, expenses, institutions, benefits, scholarships, or eligibility conditions.

- Preserve source order unless reorganization is explicitly approved.
- Keep introductory and concluding paragraphs outside the list.
- Do not convert headings into bullets.
- Do not leave list items as unrelated paragraphs.
- Use numbered lists only when sequence or ranking matters.
- Long compact lists may use balanced desktop columns but must return to one column on mobile.

## Tables and fact sets

Use a table or definition list for repeated label-value relationships, such as fees, rankings, test requirements, duration, intake, eligibility, costs, or institutional totals.

Keep explanatory copy visually separated from table borders while retaining it in the same semantic section.

## Processes, comparisons, and FAQs

- Use ordered steps only when one action follows another.
- Keep related alternatives together when students must compare them.
- Keep every FAQ question directly beside its answer.
- Questions are not bullets in a general list.
- Answers must not be moved away from their questions or merged with other answers.

## Headings

- Use a major heading only for a genuine topic change.
- Use subsection headings for related content within a topic.
- Preserve meaningful numbering.
- Do not promote explanatory sentences into oversized headings.
- Do not demote headings into bullets.
- Shorten display headings only when meaning is fully preserved.
- Follow the shared typography scale and allow safe wrapping.

## Source cleanup

Clean presentation artifacts without changing meaning:

- Remove leftover Markdown markers.
- Remove accidental bullets attached to headings.
- Repair missing spaces and import artifacts.
- Normalize punctuation according to the approved editorial style.
- Preserve meaningful numbers and labels.
- Do not invent facts, outcomes, statistics, eligibility, or guarantees.
- Qualify externally sourced requirements that vary by institution, programme, applicant, or date.

## Choosing a layout

Select presentation from content characteristics:

- **Narrative:** readable text column with controlled line length.
- **Parallel items:** list or responsive grid.
- **Label-value facts:** table or definition list.
- **Ordered activity:** numbered process or timeline.
- **Related alternatives:** comparison layout.
- **Dense supporting detail:** accordion only when it improves usability and does not hide essential information.
- **Important action:** CTA placed after the decision-supporting content it relates to.

Do not choose a card, split, grid, or accordion merely to create visual variety.

## Responsive behavior

Responsive adaptation may change presentation, not meaning or relationships.

- Related content remains grouped at every breakpoint.
- Columns may stack without changing reading order.
- Lists must not overflow horizontally.
- Headings must not clip.
- Text retains readable line length and spacing.
- Controls remain touch-friendly.

## Implementation process for each country

1. Read the complete source from beginning to end.
2. Create a semantic outline without considering components.
3. Classify each segment by its content role.
4. Attach every continuation to the idea it explains.
5. Attach every list or table to its introduction.
6. Confirm every title is directly followed by its content.
7. Select components only after grouping is complete.
8. Preserve the country’s natural order unless an approved UX reason requires a change.
9. Compare the structured page with the full source for omissions and duplication.
10. Inspect desktop and mobile rendering from top to bottom.

## Semantic QA checklist

A page is not complete until all answers are yes:

- Does every paragraph belong to the correct topic?
- Is every heading directly connected to its content?
- Are continuations kept with the idea they continue?
- Are introductions kept with their lists or tables?
- Are parallel items rendered consistently?
- Are unrelated topics separated?
- Are related topics prevented from becoming arbitrary cards?
- Are questions paired with their answers?
- Is the original meaning and source order preserved?
- Is any content missing, duplicated, orphaned, or misplaced?
- Does mobile preserve the same semantic relationships?

Random line-by-line, paragraph-by-paragraph, capitalization-based, punctuation-based, or pattern-only splitting is prohibited.
