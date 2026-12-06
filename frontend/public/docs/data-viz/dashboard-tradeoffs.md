# Dashboard Design Tradeoffs

> **Source**: This content is adapted from the [Dashboard Design Patterns - Tradeoffs](https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/tradeoffs.md) project, based on Bach et al., *Dashboard Design Patterns*, IEEE VIS 2022.

## Introduction

Every design problem is unique: you have to consider its users, tasks, context, devices and more. Design tradeoffs are inevitable when no solution is optimal, that is, when what you know about a design problem (guidelines, heuristics, existing solutions) contradicts itself.

You can use what you know to inform your approach, but you will also need other activities: reasoning, experimentation and prototyping, and user-centered design and evaluation. One decision will often influence or conflict with another, causing further tradeoffs and requiring constant iteration towards a good design.

---

## Four parameters

Dashboard design has **four parameters**, listed here in no particular order:

- the **screenspace** you have available for your design;
- the number of **pages** you distribute your information across, given that viewers can see only one page at a time;
- the amount of **abstraction** in your data and information;
- the amount of **interactivity** viewers need to access the information in your dashboard.

<figure class="dv-figure">
<img src="/svgs/data-viz/figures/tradeoffs-parameters.svg" alt="The four parameters, screenspace, number of pages, abstraction and interaction, each connected to the other three by two-way arrows." class="dv-art dv-art-md" />
<figcaption>Each parameter is connected to the other three: changing one puts pressure on the rest.</figcaption>
</figure>

You can **increase** or **decrease** each parameter:

| Parameter | Increase it by… | Decrease it by… |
| --- | --- | --- |
| Screenspace | showing the dashboard on a larger screen, or letting it overflow (page scroll) | showing it on a phone, or embedding it in an existing interface |
| Pages | distributing content across more pages | combining content onto the same page |
| Abstraction | showing aggregated data, single values or derived values | showing more detail about your data and information |
| Interactivity | providing exploration, navigation, filter and focus, and personalization | reducing the interactive means |

Ideally, you want to **minimize all four**:

- **Minimize screenspace**, because the less space a dashboard takes, the easier it is to embed or show on a phone.
- **Minimize abstraction**, to show viewers as much of your data and information as possible.
- **Minimize the number of pages**, so viewers see all the information at a glance.
- **Minimize interaction**, so viewers can do other things while watching the dashboard, and no information is hidden.

---

## Balancing parameters

If your data, information and context let you minimize all four parameters easily, you're done. In many cases, though, there is too much data and information to minimize them all.

These tradeoffs are best explained through the metaphor of **stress**:

- The more you minimize one parameter, the more stress you put on the others.
- The more you maximize your parameters, the less stress you induce.

The goal of the design process is to balance the parameters so that the overall stress in your design is as low as possible.

<figure class="dv-figure">
<img src="/svgs/data-viz/figures/tradeoffs-balancing.svg" alt="Four sliders: screenspace is decreased, so pages, abstraction and interaction are each increased." class="dv-art dv-art-sm" />
<figcaption>Decreasing screenspace pushes up the number of pages, abstraction or interaction.</figcaption>
</figure>

Here is how changing one parameter affects the others:

- To **decrease screenspace**, you must do at least one of these:
  - **increase the number of pages**, for example by moving content to other pages;
  - **increase interactivity**, for example by adding filtering and detail on demand;
  - **increase abstraction**, for example by aggregating your data or removing detail from the visualizations.
- Conversely, if you can **increase screenspace** (for example by switching to a larger screen), you **can**:
  - **decrease the number of pages**,
  - **decrease interactivity**, or
  - **decrease abstraction**.

The same holds for every pair of the four parameters. You can also compensate in either of these ways:

- increase a **single other parameter**, for example reducing space by increasing interactivity;
- increase **several other parameters a little each**, for example reducing space by adding some interactivity and somewhat increasing abstraction.

This leads to one conclusion:

> **Minimizing one parameter requires increasing one or more of the others.**

---

## Putting it into practice

- Decide early which parameter is fixed by your context. A dashboard embedded in a sidebar has fixed screenspace; a wall display can't be interacted with. Then balance the rest.
- Use the [screenspace patterns](/data-viz/dashboard-patterns#screenspace) to trade space for pages or interaction, and the [data information patterns](/data-viz/dashboard-patterns#data-information) to trade detail for abstraction.
- Check your choices against the [dashboard type](/data-viz/types-of-dashboards) you're designing. Analytic dashboards, for example, should avoid overflow so views stay comparable.
- Work through the tradeoffs as part of the [dashboard design process](/data-viz/dashboard-design).

---

## References

- [Dashboard Design Patterns - Tradeoffs](https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/tradeoffs.md)
- Bach, B., Freeman, E., Abdul-Rahman, A., Turkay, C., Khan, S., Fan, Y., & Chen, M. (2023). [Dashboard Design Patterns](https://arxiv.org/abs/2205.00757). *IEEE Transactions on Visualization and Computer Graphics*, 29(1), 342–352.
