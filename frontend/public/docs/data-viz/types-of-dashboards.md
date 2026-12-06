# Types of Dashboards

> **Source**: This content is adapted from the [Dashboard Design Patterns - Types](https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/types.md) project, which provides a comprehensive analysis of dashboard types and design patterns.

## Introduction

Our analysis reveals several *dashboard types*, with shared characteristics, similar use of design patterns, and similar goals. These demonstrate common ways of putting design patterns into practice. These dashboard types can be used in design exploration and can inform discussion about the 'best' dashboard design for a given context.

We see a distinction between **curated dashboards** and **data collection dashboards**:

- **Curated dashboards**:
    - Highly selective of data and visual representations;
    - Have a specific goal, e.g., to inform viewers about something in particular;
    - Could be considered as *author-driven storytelling* [Segel and Heer]
- **Data collection dashboards**:
    - Aim to transmit large volumes of information;
    - Allow viewers to seek the information most relevant to *their* needs.
    - Could be considered as *reader-driven storytelling* [Segel and Heer]

---

## Curated Dashboards

### Static Dashboards

<figure class="dv-figure">
<img src="/svgs/data-viz/types/static.svg" alt="A static dashboard: three key numbers with trend arrows and sparklines, above two charts, all on one screen." class="dv-art dv-art-sm" />
<figcaption>Static dashboards fit key values on a single, non-interactive screen.</figcaption>
</figure>

Common design patterns:

- **Flat** structure
- **Signature Charts**
- **Trend Arrows**
- **Numbers**
- **Open** layout

By static dashboard, we refer to the traditional notion of a dashboard as a *non-interactive* and *flat* structured display of information. These are less common now than one might imagine, which we attribute to the fact that modern dashboards are digital and it is easy to support interaction and drill-down tasks through more complex structures. Another reason might be that the range of display sizes on desktop computers, tablets, and mobiles encourages adaptive solutions (e.g., use of **overflow** or **paginated** structures).

---

### Magazine Dashboards

<figure class="dv-figure">
<img src="/svgs/data-viz/types/magazine.svg" alt="A magazine dashboard: a headline and paragraphs of text with a chart, a list and a table placed within a long scrolling page." class="dv-art dv-art-sm" />
<figcaption>Magazine dashboards interleave narrative text with charts and tables down a long page.</figcaption>
</figure>

Common design patterns:

- **Visualizations**
- **Annotations**
- **Tables**
- **Table/Grid** layout
- **Overflow** page structure

Many dashboards relating to Covid-19, climate change, politics, etc, are typically created by news agencies and similar media outlets. These dashboards are found as integral part of journalistic articles and resemble visualizations of the *magazine* genre. The text goes beyond basic meta information to provide additional commentary and storytelling about the data. These dashboards are often broken into several pages and have an **overflow** page structure with **linear layout**, with visualizations positioned at appropriate points in the text to tell a story about what the data shows.

As an example, The Economist Covid-19 tracker provides viewers with a snapshot of Covid-19 cases and deaths across Europe, with tables, timeseries, trend lines and spike maps interleaved with narrative text. In addition to regular visualization updates, written content is also frequently updated as the 'story' changes, e.g., responding to emerging trends, the effects of vaccination, etc. These dashboards naturally require more effort to design and maintain; whilst visualizations may update automatically as the data changes, editorial oversight is necessary to ensure the story remains consistent with the changing data and its visual representation.

---

### Infographic Dashboards

<figure class="dv-figure">
<img src="/svgs/data-viz/types/infographic.svg" alt="An infographic dashboard: a decorative header, a row of person pictograms with a large "7 in 10" figure, and an annotated area chart." class="dv-art dv-art-sm" />
<figcaption>Infographic dashboards use pictograms, annotation and decoration to tell a story.</figcaption>
</figure>

Common design patterns:

- **Annotations**
- **Pictograms**
- **Open** layout
- **Overflow** page structure

Some dashboards have similar designs to infographics, including decorative graphical elements and other non-data ink shown alongside data representations. Similar to magazine dashboards, they use non-data media to annotate and embellish data. For example, infographic style dashboards use text, annotations and other embellishments to enhance data presentation and, in turn, help the data to convey a story.

Infographic dashboards are often used to represent static datasets; e.g., presenting snapshots of key data on a monthly or yearly basis. Often these infographics exceeded the vertical screen-space and could be explored through scrolling). The artistic content of infographic dashboards may require additional design time and chosen annotations and embellishments will be tailored to particular data points, so are less suited for dynamic dashboard use where data changes often. These dashboards may thus have a different intended use, with an audience expected to discover them over a longer period of time, rather than checking in frequently for updates.

---

### Embedded Mini Dashboards

<figure class="dv-figure">
<img src="/svgs/data-viz/types/mini.svg" alt="An embedded mini dashboard: a small highlighted panel with a key number, a sparkline and a progress bar beside article text in another interface." class="dv-art dv-art-sm" />
<figcaption>Mini dashboards sit inside another interface and link out to a fuller dashboard.</figcaption>
</figure>

Common design patterns:

- **Flat** structure
- **Parameterized** page structure
- **Navigation** interactions

Dashboards can be embedded into other applications such as news websites. These concise *miniature* dashboards only occupy a small area on screen and usually come with a range of interactive features for navigation, or to parameterize the content. Mini dashboards use *navigation* interactions to allow movement between pages and are *linked* to a more in-depth narrative dashboard that invites further exploration beyond the initial data at-a-glance.

---

## Data Collection Dashboards

### Analytic Dashboards

<figure class="dv-figure">
<img src="/svgs/data-viz/types/analytic.svg" alt="An analytic dashboard: tabs and a filter dropdown above a list, a line chart with a brushed range, a bar chart and a scatter plot with a tooltip." class="dv-art dv-art-sm" />
<figcaption>Analytic dashboards link interactive charts that fit on one screen for comparison.</figcaption>
</figure>

Common design patterns:

- **Visualizations**
- **Tables**
- **Exploration** interactions
- **Navigation** interactions
- **Personalization** interactions
- **Parameterized** page structure
- **Tabbed** page structure
- **Linked** page structure
- **Animated** page transitions

This dashboard type is what Stephen Few would call a *Faceted Analytic Display*. We see strong parallels to the concept of *Multiple Coordinates Views*. This type generally uses complete **visualizations** (rather than simpler **signature charts** and **trend arrows**). Many of the dashboard elements are fully interactive, providing for pan+zoom, focus+context, tooltips, brushing+linking and other **exploration** and **navigation** strategies. These dashboards can also provide **parameterization**, and use **tabs** or **linking** to switch between *multiple pages* of the dashboard. Importantly, these dashboards generally do not use *overflow* pagination, since scrolling makes it more difficult to compare visualizations.

---

### Repository Dashboards

<figure class="dv-figure">
<img src="/svgs/data-viz/types/repository.svg" alt="A repository dashboard: a search field above a grid of twelve small charts that continues past the bottom of the screen." class="dv-art dv-art-sm" />
<figcaption>Repository dashboards collect many charts on one searchable, scrolling page.</figcaption>
</figure>

Common design patterns:

- **Overflow** page structure
- **Tabbed** page structures
- **Data source** metadata
- **Data descriptions**
- **Disclaimers**
- **Update information**
- **Visualizations**
- **Numbers**
- **Navigation** interactions

Many dashboards list a multitude of charts on a single website, with **overflow** page structures that make proper analytics difficult, i.e., making it more challenging to compare views. Their charts often lack textual or other narrative explanations, except for meta data information (which is often extensive). Charts may provide some interaction and usually provide links to *explore*, *filter*, and eventually *download* the raw data. Data and visualizations are updated, while choosing very common **visualizations** and **numbers** to visualize data. Extensive **meta information** is often provided for transparency and to support reuse. Repository dashboards act like landing pages for large collections of data.

---

## Design Tradeoffs

Each type balances four parameters differently: **screenspace**, the number of **pages**, the amount of **abstraction**, and the amount of **interaction**. Minimizing one means increasing one or more of the others. A mini dashboard, for example, has very little screenspace, so it relies on abstraction and navigation; an analytic dashboard avoids overflow, so it relies on interaction and multiple pages.

<figure class="dv-figure">
<img src="/svgs/data-viz/figures/tradeoffs-parameters.svg" alt="The four parameters, screenspace, number of pages, abstraction and interaction, each connected to the other three by two-way arrows." class="dv-art dv-art-md" />
</figure>

Read [Dashboard design tradeoffs](/data-viz/dashboard-tradeoffs) for how to balance them, and the [dashboard design process](/data-viz/dashboard-design) for where they come up.

---

## References

- [Dashboard Design Patterns - Types](https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/types.md)
- Segel, E., & Heer, J. (2010). Narrative visualization: Telling stories with data. *IEEE transactions on visualization and computer graphics*, 16(6), 1139-1148.
- Few, S. (2006). *Information dashboard design: The effective visual communication of data*. O'Reilly Media.

