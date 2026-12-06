# Dashboard Design Process

> **Source**: This content is adapted from the [Dashboard Design Patterns - Process and Guidelines](https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/processguidelines.md) project, based on Bach et al., *Dashboard Design Patterns*, IEEE VIS 2022.

## Introduction

Dashboard design means making many interdependent decisions: what data to show, how much to abstract it, how to represent it, how to lay it out, how to use the available screen space, and how much interaction to ask of viewers. These decisions affect each other, so no single guideline produces a good dashboard on its own.

This page gives you two things:

- **Guidelines**: general advice for dashboard design, and guidelines that refer to specific [dashboard patterns](/data-viz/dashboard-patterns).
- **A design process**: seven stages, from clarifying the context to choosing interactions, each linked to the patterns that help you make that stage's decisions.

<figure class="dv-figure">
<img src="/svgs/data-viz/figures/design-factors.svg" alt="Dashboard design factors: user, workspace, information, KPIs, layout, interaction, data, visual design and screenspace, all connected to each other." class="dv-art dv-art-md" />
<figcaption>Every design factor influences the others, so decisions in one area often mean revisiting another.</figcaption>
</figure>

---

## Guidelines

### High-level guidelines

These guidelines come from existing dashboard design literature. They are numbered for convenience, not ordered by priority.

1. Don't overwhelm viewers.
2. Avoid visual clutter.
3. Avoid poor visual design.
4. Choose KPIs carefully.
5. Align with existing workflows.
6. Don't add too much data.
7. Provide for consistency.
8. Provide interaction affordances.
9. Manage complexity.
10. Organize charts symmetrically.
11. Group charts by attribute.
12. Order charts by time.
13. Balance data and space.
14. Increase information.
15. Avoid redundant information.
16. Show information, rather than data.
17. Treat design as an iterative process.
18. Remember that context is very important.
19. State your metadata.
20. Use color carefully.

### Guidelines involving design patterns

1. Consider the [design tradeoffs](/data-viz/dashboard-tradeoffs) between screenspace, number of pages, abstraction and interaction.
2. Where space allows, provide **redundant and complementary views** (*visual representations*) and levels of abstraction (*data information*) for your data:
   - show selected *numbers* alongside *trend arrows* and *signature charts*;
   - let more abstract encodings occupy more screen space to emphasize importance or relevance;
   - use *individual values*, *derived values* and *thresholds* to show key data points at a glance.
3. For transparency, provide **meta information**:
   - state the *data source*, and give *disclaimers* about how data were processed;
   - use *tooltips* or *multiple pages* if space is constrained.
4. **Avoid overflow in analytic dashboards**, to make comparison easier: use *screenfit* or *multiple page* dashboards that fit their encodings on screen.
5. **Minimize repetitive data** using abstraction (to emphasize key data) and *parameterization* (to support *personalization*).
6. Consider the [dashboard types](/data-viz/types-of-dashboards) best suited to your audience and their information needs, and use each type's characteristic patterns as a checklist.
7. Keep a **consistent color scheme** across the whole dashboard: either reuse colors for the same data and values, or give each visualization its own clearly distinguishable scheme.
8. Choose a **layout that expresses the relations between widgets**: follow a *schema*, *group* by type or task, structure as a *table*, or *stratify* to put the most important information at the top.

---

## Process outline

The stages below are a guide through the process, not strict instructions. Any design process is iterative: expect to revisit decisions, explore alternatives and critically evaluate your current solution as you go.

<figure class="dv-figure">
<img src="/svgs/data-viz/figures/process-stages.svg" alt="The seven stages of the design process: 0 context, 1 data, 2 structure, 3 visual representations, 4 page layout, 5 screenspace and 6 interaction, with a loop back to earlier stages." class="dv-art" />
</figure>

### Stage 0: Clarify the context

Clarify the context your dashboard will be used in. This can mean making decisions about some of the questions below. The more clearly you can state these decisions, the better your later design decisions will be.

- **Audience**: who will use the dashboard?
  - What do they know about the data, and about visualization?
  - Think of real people who might use it. In design this is called a [persona](/research/user-personas).
- **Setting**: where and how will they use it?
  - On a computer screen, a phone, or embedded in a website?
  - Can they interact with it?
  - How much time do they have to view or interact with it, and how often will they consult it?
- **Tasks and decisions**: what does the audience want to do?
  - What decisions do they want to make with the data?
  - Do they want to look up values, compare, or analyze?
- **Information**: what do they need to complete those tasks and make those decisions?
  - Do they need to see all of the data?
  - Which data is most relevant?

### Stage 1: Data and information

<figure class="dv-figure">
<img src="/svgs/data-viz/figures/patterns-data-information.svg" alt="Data information patterns from more data to less data: detailed dataset, aggregated, filtered, thresholds, derived values and individual values." class="dv-art" />
</figure>

Decide which information from the dataset matters for the tasks you identified in stage 0. The [data information patterns](/data-viz/dashboard-patterns#data-information) give you options for what, and how much, to show: some show *more* data, while others abstract it and show *less*.

### Stage 2: Structure

<figure class="dv-figure">
<img src="/svgs/data-viz/figures/patterns-structure.svg" alt="Structure patterns: single page, hierarchical, parallel, open and semantic." class="dv-art" />
</figure>

Think about the overall structure of your information. Can you show everything on a single page (or screen), or do you need multiple pages to show all the information from stage 1?

A *page* here is any consistent unit of information shown to the viewer at once. If you have several pages, decide how they relate and what goes on each one. A meaningful structure helps people navigate the dashboard, and helps you keep the design consistent. For example, a *parallel* structure implies visual consistency in the layout and information on each page, while a *hierarchical* structure implies more and more detail the further you drill down. See the [structure patterns](/data-viz/dashboard-patterns#structure).

### Stage 3: Visual representations

<figure class="dv-figure">
<img src="/svgs/data-viz/figures/patterns-visual-representations.svg" alt="Visual representation patterns from more detail to less detail: tables, text lists, maps, detailed charts, signature charts, gauges and progress bars, trend arrows, pictograms and numbers." class="dv-art" />
</figure>

Find visual representations for your data and information on each page. Like data, representations can show more detail and use more screenspace, or be more concise and use less. Match the [visual representation patterns](/data-viz/dashboard-patterns#visual-representations) to the data information patterns you chose.

**Guidelines for this stage**

1. Where space allows, **provide redundant and complementary views** and levels of abstraction: show numbers alongside trend arrows and signature charts, and use individual values, derived values and thresholds to show key data points at a glance.
2. **Minimize repetitive data using abstraction** (to emphasize key data) and parameterization (to support personalization).
3. **Keep a consistent color scheme** across the whole dashboard, either by reusing colors for the same data and value, or by giving each visualization a clearly distinguishable scheme.

### Stage 4: Page layout

<figure class="dv-figure">
<img src="/svgs/data-viz/figures/patterns-page-layout.svg" alt="Page layout patterns: open, table, stratified, grouped and schematic." class="dv-art" />
</figure>

Develop the layout of each page by organizing its components and visual representations into a meaningful structure. That structure should reflect how components relate to each other and how important they are to the viewer. For example, if you have lots of similar information, such as a line chart for each region, consider a *table* layout that emphasizes the repetition, with each widget showing similar information about its own data. See the [page layout patterns](/data-viz/dashboard-patterns#page-layout).

### Stage 5: Screenspace

<figure class="dv-figure">
<img src="/svgs/data-viz/figures/patterns-screenspace.svg" alt="Screenspace patterns from more concise to less concise: screenfit, overflow, detail on demand, parameterized and multiple pages." class="dv-art" />
</figure>

Decide how to deal with screen space. You can:

- try to fit everything onto a single screen, or
- find ways to show, interactively, the data that doesn't fit on a static screen.

**Guidelines for this stage**

1. **Avoid overflow in analytic dashboards**, to make comparison easier: use single-screen or paginated dashboards that fit their encodings on screen.

See the [screenspace patterns](/data-viz/dashboard-patterns#screenspace) and the [design tradeoffs](/data-viz/dashboard-tradeoffs).

### Stage 6: Interactivity

<figure class="dv-figure">
<img src="/svgs/data-viz/figures/patterns-interactions.svg" alt="Interaction patterns: exploration, navigation, personalization, and filter and focus." class="dv-art" />
</figure>

Decide which interaction components you need to support:

- exploration,
- filter and focus,
- navigation, and
- personalization.

1. Interaction is a powerful way to personalize, explore, navigate and focus.
2. **Minimize interaction**: if you can solve something with little or no interaction, do.

See the [interaction patterns](/data-viz/dashboard-patterns#interactions).

---

## References

- [Dashboard Design Patterns - Process and Guidelines](https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/processguidelines.md)
- Bach, B., Freeman, E., Abdul-Rahman, A., Turkay, C., Khan, S., Fan, Y., & Chen, M. (2023). [Dashboard Design Patterns](https://arxiv.org/abs/2205.00757). *IEEE Transactions on Visualization and Computer Graphics*, 29(1), 342–352.
