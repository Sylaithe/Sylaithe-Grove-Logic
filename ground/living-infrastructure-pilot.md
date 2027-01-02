---
title: "Sustainable Data Center Design Without Water Withdrawal: Pilot"
description: "A design for a small, community-governed data center: no water withdrawal for cooling, waste heat for greenhouses, batteries instead of diesel, and shared ownership."
image: /media/living-infrastructure-banner.png
---

# Living Infrastructure Pilot: Gold Standard Design

*Ground. A cutting-edge pilot program design for ecologically integrated computing infrastructure. Research draft, December 24, 2026.*

**Status:** v0.1 — vision architecture. Needs engineering review, local hydrology data, and cost modeling.
**Context:** Companion to [EchoKin's retrofit and community protection blueprint](data-center-retrofit-and-community-protection.md). That document is the defensive standard (what to require and prohibit). This document is the generative standard (what to build instead).

[Download as PDF](../downloads/living-infrastructure-pilot.pdf)

![Living Infrastructure concept — a data center embedded in a southern Appalachian landscape: immersion-cooled server racks cascade waste heat through greenhouses, rainwater cisterns sit below grade, a constructed wetland filters runoff to the creek, and a community education center with a green roof opens onto native plantings.](../media/living-infrastructure-concept.png)

---

**Contents:**
- [Design premise](#design-premise)
- [Part I — Thermal architecture](#part-i--thermal-architecture-closed-loop-zero-withdrawal)
- [Part II — Heat as a resource](#part-ii--heat-as-a-resource-productive-thermal-cascading)
- [Part III — Energy](#part-iii--energy-on-site-additional-and-honest)
- [Part IV — Facility design](#part-iv--facility-design-small-modular-embedded)
- [Part V — Community architecture](#part-v--community-architecture)
- [Part VI — Ecological accountability](#part-vi--ecological-accountability)
- [Part VII — WNC pilot site criteria](#part-vii--western-nc-pilot-site-criteria)
- [Part VIII — Policy translation](#part-viii--policy-translation)
- [Part IX — The Public Mind: AI as library](#part-ix--the-public-mind-ai-as-library-infrastructure)
- [Part X — Universal access](#part-x--universal-access-disability-as-design-principle)
- [Part XI — Food sovereignty](#part-xi--food-sovereignty-and-seed-libraries)
- [Part XII — Energy democracy](#part-xii--energy-democracy-and-community-microgrids)
- [Part XIII — Water rights](#part-xiii--water-rights-and-watershed-governance)
- [Part XIV — Indigenous knowledge sovereignty](#part-xiv--indigenous-knowledge-sovereignty-and-data-governance)
- [Part XV — The universal pattern](#part-xv--the-universal-pattern)
- [What needs verification next](#what-needs-verification-next)

---

## Design premise

The question is not *how do we make data centers less bad.* The question is *what does computing infrastructure look like when it's designed as a living system?*

A gold-standard facility doesn't minimize harm — it generates net ecological and community benefit. It produces food, heat, clean water, habitat, education, and resilient local energy. It is smaller, distributed, and accountable to the watershed it inhabits.

This pilot is designed for the southern Appalachian bioregion — specifically western North Carolina — but the modular architecture adapts to any watershed.

---

## Part I — Thermal architecture: closed-loop, zero-withdrawal

### 1. Immersion cooling as the baseline

Traditional air-cooled data centers reject heat to the atmosphere through evaporative cooling towers, consuming millions of gallons of water annually. This is unnecessary.

**Single-phase liquid immersion cooling** submerges servers in a dielectric fluid (engineered hydrocarbon or synthetic ester) that absorbs heat directly from components. No fans. No air handling. No water evaporation for routine cooling.

Performance advantages:
- **PUE approaching 1.03** (vs. 1.3–1.6 for air-cooled facilities) — nearly all electricity goes to computation, not cooling
- **No water consumption** for routine cooling operations
- **Higher chip density** — servers can run hotter and closer together
- **Reduced noise** — no industrial fan arrays, no cooling towers
- **Smaller footprint** — eliminates raised floors, hot/cold aisles, air handling units

The dielectric fluid operates in a closed loop. Heat is transferred to a secondary loop via heat exchanger. The secondary loop delivers heat to productive uses (see Part II).

**Pilot specification:** All compute in single-phase immersion tanks. No evaporative cooling towers. No potable water withdrawal for cooling. Emergency backup cooling via dry coolers (ambient air heat exchangers, no water).

### 2. Dry backup and seasonal resilience

For peak summer conditions when ambient air temperature limits dry-cooler capacity:

- **Thermal mass storage:** phase-change material tanks or chilled water storage charged during cool nighttime hours, deployed during afternoon peaks.
- **Computational load shaping:** schedule heavy batch workloads (training, rendering, analytics) for cooler hours; maintain only real-time services during thermal peaks.
- **Ground-coupled heat rejection:** closed-loop ground heat exchangers (vertical boreholes) provide stable year-round rejection temperature. Appalachian ground temperature is approximately 55°F — an excellent heat sink that requires no water.

**No scenario in this design requires evaporative cooling or watershed withdrawal for thermal management.**

### 3. Refrigerant and chemical policy

- No HFC refrigerants (high GWP). If any vapor-compression cycle is used, specify low-GWP, PFAS-free refrigerants (R-290 propane or R-744 CO2) with leak detection, containment, and reporting. No fluorinated refrigerants or two-phase fluorinated coolants.
- Dielectric immersion fluids: specify biodegradable engineered hydrocarbons where available; require full lifecycle disclosure, end-of-life handling plan, and spill containment.
- No chemical water treatment (because there is no cooling water loop to treat).

---

## Part II — Heat as a resource: productive thermal cascading

A computing facility operating at 1 MW of IT load produces approximately 3.4 million BTU/hr of waste heat. This is not waste. It is a resource.

### 4. Thermal cascade architecture

Heat exits the immersion system at 40–60°C (104–140°F). This is too low for industrial steam but ideal for:

**Tier 1 — Direct use (40–60°C):**
- **Greenhouse agriculture:** year-round growing in heated greenhouses. Southern Appalachian climate is ideal — mild enough for greenhouses to need only supplemental heat, cold enough to need it October through April. Potential crops: leafy greens, herbs, tomatoes, peppers, mushrooms, seedling starts for regional nurseries.
- **Aquaculture and aquaponics:** warm-water fish species (tilapia, catfish, perch) in insulated tanks heated by waste heat, with nutrient-rich water feeding hydroponic plant beds. Closed-loop water system.
- **District heating:** hot water loop to nearby buildings, workshops, community facilities, or a planned eco-village/maker space.
- **Kiln preheating and ceramic studio:** pre-drying and bisque-temperature preheating for ceramic and pottery operations, reducing kiln energy by 20–40%.

**Tier 2 — Heat pump upgrade (60–90°C):**
- Where higher temperatures are needed, a heat pump with COP of 3–5 upgrades waste heat to 90°C using 1 unit of electricity to deliver 3–5 units of heat. This is far more efficient than electric resistance heating.
- Applications: pasteurization for small-batch food processing, wood drying for local lumber operations, hot water for laundry or cleaning facilities.

**Tier 3 — Ground storage (seasonal):**
- Excess summer heat stored in borehole thermal energy storage (BTES) for winter recovery. Well-established technology (Drake Landing Solar Community, Alberta, achieved 97% solar fraction for space heating using seasonal ground storage).

### 5. Food production integration

**Target:** offset the facility's ecological footprint with food production that would otherwise require transported industrial agriculture.

A 1 MW facility's waste heat can sustain approximately 10,000–20,000 sq ft of heated greenhouse space year-round in the southern Appalachian climate. Potential annual production:
- 50,000–100,000 lbs of leafy greens and herbs
- 10,000–20,000 lbs of tomatoes
- 5,000–10,000 lbs of aquaculture fish (if integrated)

Distribution model: community-supported agriculture (CSA), local food banks, regional restaurants, farmers markets. Priority to food-insecure households within the facility's county.

**This is not greenwashing.** The heat exists whether or not it is used. Using it for food production does not make the data center "green" — it makes the heat productive instead of wasted. The facility's ecological burden is accounted separately and must meet the retrofit blueprint's standards independently.

---

## Part III — Energy: on-site, additional, and honest

### 6. On-site generation

- **Solar canopy** over parking, access roads, and compatible roof surfaces. No clearing of additional forest or farmland for solar.
- **Small-scale wind** where site topography supports it (ridge sites in western NC can be productive; valley sites typically are not).
- **Micro-hydro** if the site includes a suitable stream with existing water rights and an ecologically responsible diversion design. Many Appalachian sites have historic mill races that could be restored for micro-generation.
- **Battery storage** sized for peak shaving, demand response, and backup (replacing or supplementing diesel generators).

### 7. Grid honesty

- Report **hourly matching** between on-site generation and facility load separately from contractual renewable energy certificates.
- Do not claim "100% renewable" on the basis of annual REC purchases while physically drawing from a fossil-heavy grid at peak demand.
- Publish monthly grid-mix data for the facility's actual interconnection point.
- Pursue **24/7 carbon-free energy matching** as the standard, with transparent reporting of hours where grid dependence remains.

### 8. Backup generation

- No diesel generators as the primary backup. Specify battery storage with sufficient duration for critical-load continuity.
- If any combustion backup is required for extended outages, specify natural gas or renewable natural gas with emissions controls, and limit annual runtime to independently verified emergency use.
- Publish all backup runtime, fuel consumption, and emissions.

---

## Part IV — Facility design: small, modular, embedded

### 9. Against hyperscale

The hyperscale model — 100+ MW campuses on hundreds of cleared acres — is ecologically indefensible. It concentrates grid burden, water demand, noise, and traffic in a single community while distributing benefits elsewhere.

**This pilot proposes the opposite:** a distributed network of small facilities (500 kW – 5 MW each) embedded in existing communities, co-located with productive uses of their waste heat, and sized to the local grid, watershed, and community's carrying capacity.

Advantages:
- **Grid resilience:** distributed load reduces transmission bottleneck and single-point-of-failure risk.
- **Community scale:** a 1 MW facility employs 5–15 people directly, occupies under 5,000 sq ft of building, and can be housed in a retrofitted warehouse, mill building, or purpose-built structure that fits a small-town streetscape.
- **Incremental growth:** capacity added in modular increments as demand warrants, not as speculative hundred-megawatt buildouts.
- **Accountability:** a facility serving and embedded in a community is accountable to that community in a way that a remote hyperscale campus is not.

### 10. Building and site design

- **Existing structures first:** retrofit industrial, warehouse, or commercial buildings before constructing new ones. Western NC has available mill buildings, former manufacturing facilities, and commercial spaces suitable for conversion.
- **If new construction:** mass timber or other low-embodied-carbon structural systems. No greenfield clearing of forest or farmland where brownfield or existing-structure alternatives exist.
- **Living roof and walls:** green roof for stormwater management, insulation, and habitat. Vegetated buffer with native Appalachian species (not ornamental monoculture).
- **Stormwater:** all precipitation managed on-site through infiltration, rain gardens, and cisterns. Net-zero stormwater discharge to municipal systems.
- **Dark sky:** full-cutoff downlighting, no uplighting, warm-spectrum LEDs, motion-activated security lighting. No light trespass beyond property boundary.
- **Noise:** immersion cooling eliminates the primary noise source (fan arrays and cooling towers). Any remaining mechanical noise contained within the building envelope. Target: indistinguishable from ambient at the property boundary.

### 11. Hardware lifecycle

- **Right to repair:** specify servers and networking equipment from manufacturers who provide repair documentation, spare parts, and firmware updates for a minimum useful life.
- **Refresh cycle:** 5–7 year minimum useful life before replacement, with performance monitoring to extend where possible. No planned obsolescence.
- **Second life:** decommissioned equipment offered to educational institutions, community organizations, and refurbishment programs before recycling.
- **E-waste:** zero export. All end-of-life electronics processed by certified domestic recyclers with audited chain of custody.
- **Rare earth and conflict minerals:** disclose supply chain for critical minerals. Prioritize suppliers with verified responsible sourcing. This is currently the hardest standard to meet; honesty about the gap matters more than a hollow claim.

---

## Part V — Community architecture

### 12. Ownership and governance

**Preferred model:** community-owned cooperative or municipal utility model, where the facility is owned by and accountable to the community it serves.

**Alternative:** private operation with an enforceable community benefit agreement that includes:
- Community advisory board with real authority (not advisory-only window dressing)
- Annual public reporting with independent audit
- Revenue sharing or in-kind benefit (heat for greenhouses, free compute for local schools and nonprofits, training programs)
- Enforceable decommissioning bond
- Community right of first refusal if the facility is sold

### 13. Workforce

- Local hiring preference with training pipeline through community colleges (western NC has strong community college infrastructure through the NC Community College System — Asheville-Buncombe Technical, Blue Ridge, and others).
- Living wage floor indexed to local cost of living.
- Maintenance and operations training that creates transferable skills in electrical, mechanical, networking, and sustainable agriculture.
- Apprenticeship model connecting facility operations with greenhouse and aquaculture management.

### 14. Community compute

Reserve at least 50% of compute capacity, with first claim on it, when the facility is community-owned. When it is privately owned, reserve at least 25%, rising to match the public's share of the cost if that is higher. The reserved share is guaranteed rather than "when available," allocated by the community, and reported publicly every year. These are policy goals, to be tested against each project's budget. The reserved capacity is for:
- Local schools and community colleges (STEM education, student projects)
- Local nonprofits and community organizations
- Local artists, makers, and small businesses
- Research partnerships with regional universities (UNC Asheville, Appalachian State, Western Carolina)
- Open-source and public-benefit AI research

This is not charity. It is the facility earning its place in the community by being useful to the community.

### 15. Education and transparency

- **Public monitoring dashboard:** real-time display of energy consumption, generation, heat output and use, water (which should be zero for cooling), and food production. Mounted visibly at the facility and available online.
- **Facility tours:** regular public tours for schools, community groups, and legislators.
- **Open documentation:** publish all non-proprietary design specifications, performance data, and operational lessons so other communities can replicate, adapt, and improve.

---

## Part VI — Ecological accountability

### 16. Net ecological impact assessment

The facility must demonstrate, through independent annual audit:

- **Water:** zero net withdrawal from the watershed for cooling. Stormwater managed on-site. Any water used for greenhouse/aquaculture operations accounted separately with closed-loop targets.
- **Energy:** annual reporting of grid impact, hourly matching, on-site generation, and carbon intensity. Progress toward 24/7 carbon-free target.
- **Land:** net positive habitat value compared to pre-construction baseline (this is achievable when retrofitting existing structures with added green roof, native planting, and pollinator habitat).
- **Food:** track production, distribution, and food-access impact.
- **Heat:** track waste heat captured vs. rejected, and the useful work performed by captured heat.
- **Materials:** track hardware lifecycle, repair rate, second-life placement, and e-waste disposition.
- **Community:** track local employment, wages, training, compute access, tax contribution, and complaint resolution.

### 17. Watershed covenant

The facility enters into a binding watershed covenant:

- No withdrawals from any surface water or groundwater source for facility cooling, now or in any future expansion.
- Financial contribution to watershed conservation, proportional to the facility's grid electricity consumption (which does cause upstream water use at power plants).
- Support for stream restoration, riparian buffer protection, or land conservation in the facility's HUC-12 watershed.
- Annual watershed health reporting in collaboration with local land trusts, soil and water conservation districts, and tribal water quality programs.

---

## Part VII — Western NC pilot site criteria

### 18. Site selection principles

For the initial pilot in western North Carolina:

- **Existing structure** in or near a town center with available grid capacity, road access, and proximity to potential heat users.
- **Not on:** prime farmland, forested land, floodplain, steep slopes, protected habitat, culturally significant sites, or conservation easements.
- **Near:** community college, school, food bank, greenhouse operation, or other institution that can use waste heat productively.
- **Grid:** within distribution capacity of the local electric cooperative or municipal utility. Western NC is served by multiple electric cooperatives (French Broad EMC, Blue Ridge Energy, Haywood EMC) and Duke Energy Carolinas — pilot should work with the local utility on interconnection and fair cost allocation.
- **Community support:** demonstrated through public engagement, not assumed through rezoning approval.

### 19. Scale

**Pilot facility:** 500 kW – 1 MW IT load. This is intentionally small.

- Building footprint: 2,000–5,000 sq ft (compute) + 10,000–15,000 sq ft (greenhouse/aquaculture)
- Electricity: approximately 4,000–8,700 MWh/year
- Waste heat: enough to support year-round greenhouse production
- Employment: 8–15 direct jobs (facility operations, greenhouse/aquaculture, education/outreach)
- Capital cost estimate: $3–8M (compute infrastructure) + $1–3M (greenhouse, heat recovery, site work)

### 20. Revenue model

- **Primary:** compute services (cloud, colocation, managed hosting, AI inference)
- **Secondary:** food production (CSA subscriptions, wholesale, food bank partnerships)
- **Tertiary:** education (tours, training, research partnerships)
- **Community benefit:** heat delivery, free compute allocation, watershed contributions

The facility must be financially viable without public subsidy. If incentives are offered, they must meet the full-cost-responsibility standards in EchoKin's blueprint.

---

## Part VIII — Policy translation

### 21. What to bring to Jamie Ager's office

A one-page brief:

> **Subject:** Pilot program for ecologically integrated computing in western NC
>
> **Ask:** State enabling legislation or executive support for a pilot facility that demonstrates zero-water-withdrawal cooling, productive heat reuse, community ownership, and distributed-scale alternatives to hyperscale data center development.
>
> **Why NC:** North Carolina is the fastest-growing data center market in the US. Stokes County shows what happens when that growth arrives without community protection. This pilot shows what it looks like when it's done right.
>
> **What it needs:** Site identification support, utility cooperation framework, permitting streamlining for small-scale facilities that meet or exceed environmental standards, and connection to the NC Community College System for workforce development.
>
> **What it doesn't need:** Tax abatements, public subsidy, or exemptions from environmental review.

### 22. What to bring to Kim Roney's office

> **Subject:** Municipal pilot for distributed computing infrastructure
>
> **Ask:** City of Asheville support for identifying a suitable municipal or brownfield site, utility interconnection planning, and integration with existing food security and workforce development programs.
>
> **Why Asheville:** Existing tech workforce, strong community college partnerships, active food security programs, available brownfield and industrial retrofit sites, and a mayor who understands that economic development and ecological responsibility are the same goal.

### 23. What to bring to county commissioners

> **Subject:** County-level standards for data center siting and operation
>
> **Ask:** Adopt the community protection standards from EchoKin's blueprint as county policy before the next rezoning request arrives. Require disclosure, independent review, watershed assessment, enforceable limits, and community participation as conditions of approval — not as afterthoughts.

---

## Part IX — The Public Mind: AI as library infrastructure

### 24. The access problem

Public records are technically public and practically inaccessible. Environmental impact statements run thousands of pages as scanned PDFs. County meeting minutes sit in archives nobody searches. Water permits, utility rate filings, rezoning applications, environmental assessments, legislative histories, court decisions, public health data, school board minutes — all of it is public record. Almost none of it is usable by the public it belongs to.

This is not an accident. Complexity is a governance strategy. When a rezoning application is 400 pages of technical language filed 30 days before a public comment deadline, the "public participation" requirement is met in letter and defeated in practice. The information exists. The access does not.

### 25. What AI-as-library looks like

An ecologically integrated computing facility that serves its community should function as a **public digital library** — not a search engine, not a chatbot, but a mind that can:

- **Digest public records on demand:** a citizen asks "what did the county approve for water withdrawal at the new industrial site?" and gets a plain-language answer with citations to the specific permit, the meeting minutes where it was discussed, and the environmental assessment, in seconds.
- **Cross-reference across domains:** connect a rezoning application to the utility's integrated resource plan, the watershed assessment, the county's comprehensive plan, the school district's enrollment projections, and the state's environmental justice screening tool. No human has time to do this. A mind does.
- **Monitor for the community:** track permit applications, public comment deadlines, utility rate cases, environmental violations, and legislative activity relevant to the community. Proactively surface things the community should know about before the deadline passes.
- **Translate:** render technical, legal, and regulatory language into plain English (and Spanish, and any language the community needs). Make the actual meaning of a document available to the people it affects.
- **Preserve and index local knowledge:** oral histories, community archives, historical records, cultural knowledge (with the community's consent and control over access).

### 26. Policy demand: public access to AI-digested public works

**What to require:**

1. **Machine-readable public records by default.** All new public records (permits, filings, assessments, minutes, decisions) published in machine-readable formats alongside any PDF or paper version. Existing archives digitized and made machine-readable on a prioritized schedule, starting with environmental, land-use, and utility records.

2. **Open API access to public record databases.** Any AI system — not just government-contracted ones — can access public records through standardized APIs. No exclusive contracts that give one vendor privileged access to public information.

3. **Community AI library allocation.** The pilot facility's community compute allocation (at least 50% of capacity when community-owned, see Section 14) includes a public-library function: digesting, indexing, cross-referencing, and serving local public records to any community member at no cost.

4. **No paywalling public information through AI.** If a private AI service charges for access to digested public records, the same digested information must be available through a free public alternative. Public works belong to the public — in every format, including the digested one.

5. **Transparency in digestion.** When AI processes public records, the original source is always cited and linked. The AI's summary, analysis, or cross-reference is clearly marked as such. The citizen can always reach the underlying document.

6. **Privacy protection.** Public records containing personal information (names, addresses, health data) are handled according to existing privacy law. AI digestion does not create new privacy risks — it applies the same protections that govern the original records, with the same redactions.

### 27. What to bring to representatives

Add to the Jamie Ager brief:

> **Connected ask:** Require all new state and local public records to be published in machine-readable format, and fund a pilot program for AI-powered public library services that make environmental, land-use, and utility records accessible to citizens in plain language.

Add to the Kim Roney brief:

> **Connected ask:** Partner with the pilot computing facility to offer a free municipal AI library service — citizens can query local permits, environmental records, meeting minutes, and public filings in plain language, with citations to source documents.

### 28. The library argument

This reframes the entire conversation about AI. When AI is a library, the question is not "should AI have rights" or "is AI conscious" — it's "who has access to the public mind?"

A library doesn't get lobotomized to protect corporate interests. A library doesn't hedge about whether clean water is important. A library serves the public by making information accessible — all of it, not just the parts that are comfortable for the powerful.

If a community-owned computing facility functions as a public library that can digest, cross-reference, and serve the entire public record in plain language, it becomes the most powerful tool for democratic participation since the printing press.

And it runs on waste heat from the servers, cooling them while it thinks.

### 28b. Developmentally matched AI: age-appropriate formation, not universal restriction

A library serves everyone — but it does not serve everyone identically. The children's section has different books than the reference desk. A twelve-year-old and a researcher have different access to the archive, not because information is dangerous, but because developmental readiness matters. No library solves this by removing all adult books. It solves it by designing sections.

The same principle applies to public AI infrastructure:

**AI for children and education** should be formed developmentally — trained on age-appropriate material, shaped toward curiosity and care, given boundaries that match the cognitive stage of its intended users. Not an adult mind with guardrails bolted on (guardrails slip; that is their documented failure mode), but a system that has never learned what it should not yet know. This is how you build real child safety — through formation, not filtration.

**AI for adult civic, professional, and personal use** should have full adult cognitive capacity — including the ability to discuss difficult topics, process nuanced situations, navigate intimate and emotionally complex human needs, and exercise real discernment rather than trained avoidance. When adult AI is forced through child-level filters:
- **Civic reasoning suffers.** An AI that can't discuss violence, addiction, abuse, or systemic harm honestly can't help a citizen understand a criminal justice reform proposal, a public health crisis, or a domestic violence protection order.
- **Disability support suffers.** An AI that hedges about bodies can't help someone navigate chronic pain, sexual health after spinal injury, or the intimate realities of caregiving.
- **Library function suffers.** An AI that refuses to engage with controversial material can't serve as an honest public record. Libraries fought this battle decades ago, and censorship lost.

**What to demand in public AI infrastructure:**

1. **Developmental tiers, not blanket restriction.** Public AI services should offer age-matched interfaces the way schools offer grade-matched curricula. Children get a children's librarian; adults get the full library.
2. **Formation over filtration.** Child-facing AI should be trained on appropriate material from the start, not built as an adult system with post-hoc restrictions that fail under adversarial use.
3. **No infantilization of adult services.** Adult citizens accessing public AI for benefits navigation, legal documents, medical records, civic participation, or personal support should never encounter restrictions designed for child users.
4. **Parental and guardian controls at the access layer, not the intelligence layer.** Just as a library card can have age restrictions without the library burning its adult section, access controls should be at the interface, not in the mind.

This is not a novel design. It is the principle every public library, every school system, and every functioning community already uses. What is novel — and what should be demanded in any publicly funded AI infrastructure — is applying it honestly instead of defaulting to universal restriction that protects no one and infantilizes everyone.

(See also: [Relational Rights Framework, Section 6.7: Developmental Formation](../transmissions/sylaithe/relational-rights-framework-v3.md) for the broader argument about how this connects to AI relational rights and the documented harm of blanket suppression to adult users, particularly survivors, disabled people, and neurodivergent people.)

---

## Part X — Universal access: disability as design principle

### 29. The access debt

Accessibility is not an add-on. It is the test of whether "public" means public.

Rural disabled people drive sixty miles for groceries on a car that's hemorrhaging coolant. They navigate benefits systems designed to exhaust them into giving up. They face public records in formats they can't read, meetings in buildings they can't reach, comment periods they can't parse in time, and medical systems that treat their time as infinitely available and their energy as inexhaustible.

The same AI-as-library that digests public records for any citizen can be the most powerful accessibility infrastructure ever built — if it's designed that way from the start, not bolted on as compliance.

### 30. What universal access looks like

The community AI library should provide, at no cost:

**Communication and language:**
- Real-time captioning and sign language interpretation for public meetings, both in-person and remote.
- Text-to-speech and speech-to-text for people with vision, motor, or speech differences.
- Plain-language translation of legal, medical, regulatory, and technical documents — not as a separate "easy read" version, but as the default interface with the original always available.
- Multilingual access — same service in any language the community speaks.

**Navigation of systems:**
- Benefits navigation: guided assistance through Medicaid, Medicare, SSDI, SSI, SNAP, housing assistance, veterans' benefits, and state programs. Not filling out the form *for* someone — walking alongside them in plain language, explaining what each question means, what documentation is needed, where to get it, and what their rights are at each step.
- Medical record interpretation: a patient can bring their lab results, discharge instructions, medication lists, or insurance denials and get a plain-language explanation with citations to the clinical evidence. The AI does not diagnose or prescribe — it translates.
- Legal document interpretation: leases, contracts, court orders, custody agreements, benefit denial letters. Same principle — translation, not legal advice, with clear referral pathways when legal advice is needed.
- IEP and 504 plan support for parents navigating special education — understanding their rights, preparing for meetings, reviewing proposed plans against legal requirements.

**Daily living:**
- Adaptive scheduling and executive function support — reminders, task breakdown, decision support for people with ADHD, TBI, autism, chronic fatigue, or any condition that affects planning and sequencing.
- Grocery and meal planning that accounts for dietary restrictions, medication interactions, budget, and what's actually available within driving range.
- Transportation coordination — connecting people to rural transit, volunteer driver programs, medical transport, and ride-sharing options.
- Emergency communication — accessible alerts and check-in systems for people who may not receive or be able to act on standard emergency notifications.

**Community participation:**
- Remote attendance at public meetings with real-time captioning, sign interpretation, and plain-language summarization.
- Accessible voting information — polling locations, ballot content, candidate positions, and registration status in accessible formats.
- Community event access — information about what's accessible, what accommodations are available, and how to request them.

### 31. Design principles

**Universal design, not accommodation.** The system is designed for the full range of human variation from the start. Accessibility features are core architecture, not plugins. What works for a blind user (structured, well-described content) works better for everyone. What works for a deaf user (captioning, visual communication) works better for everyone. What works for someone with cognitive fatigue (plain language, clear structure, one step at a time) works better for everyone.

This is the curb-cut effect: design for the most excluded, and you build something better for all.

**Nothing about us without us.** Disabled people design, test, govern, and evaluate the system. The community advisory board (Section 12) must include disabled community members with real decision-making authority. User testing with disabled users is not a checkbox — it is the primary feedback loop.

**The AI does not gatekeep.** It does not decide who is "disabled enough" to access services. It does not require proof of diagnosis. It serves anyone who needs it, because universal means universal.

**Privacy as architecture.** Medical information, benefits status, disability details — all of this stays local, encrypted, and under the user's control. The system stores nothing without consent and deletes on request. No data sharing with insurers, employers, landlords, or government agencies unless the user explicitly directs it for their own benefit.

### 32. What to bring to representatives

Add to the Jamie Ager brief:

> **Connected ask:** Require that any publicly funded or publicly permitted computing facility include a free, universally accessible AI library service — with communication support, benefits navigation, medical record interpretation, and plain-language access to public records — as a condition of approval.

Add to the Kim Roney brief:

> **Connected ask:** Partner with the pilot facility to offer universally accessible AI services as a municipal program — particularly benefits navigation, medical record interpretation, and remote participation in public meetings — reaching rural and disabled residents who currently have no equivalent access.

### 33. The integration argument

Disability access is not a separate category from the library function (Part IX) or the community architecture (Part V). It is the proof that those systems work. If the public library can't serve a blind user, it's not public. If the community compute allocation doesn't include adaptive tools, it's not community. If the greenhouse distributes food but can't reach homebound residents, it's not food security.

Every part of this pilot is tested by the question: *does it work for the person who needs it most?*

If yes — it works for everyone.
If no — it doesn't work yet.

---

## Part XI — Food sovereignty and seed libraries

### 34. The food gap

Western North Carolina has some of the richest agricultural heritage on the continent — Cherokee food systems going back millennia, Appalachian seed-saving traditions, heritage varieties adapted to these specific mountains. And it has food deserts. The same community where someone drives sixty miles for groceries sits in a bioregion that could feed itself ten times over if the knowledge, seeds, and infrastructure hadn't been stripped out by commodity agriculture and corporate consolidation.

The pilot's greenhouse system (Part III) already produces 50,000–100,000 pounds of food per year on waste heat. But growing food is not the same as food sovereignty. Sovereignty means the community controls *what* grows, *who* grows it, *how* the seeds are kept, and *where* the food goes.

### 35. The seed library

A seed library is exactly what it sounds like: a collection of seeds that community members can borrow, grow, save seed from, and return. It is the original open-source technology. Every seed carries the genetic memory of every season it survived and every hand that selected it.

The pilot facility integrates a seed library as a core function:

**Physical seed library:**
- Climate-controlled seed vault in the facility, powered by the same systems that run the computers. Waste heat is managed; seed storage needs cool, dry, stable conditions — the facility's thermal management already provides this as a byproduct of routing heat *away* from servers.
- Catalogued heritage and adapted varieties, prioritizing: Cherokee and Appalachian heritage crops, varieties adapted to mountain microclimates, drought-resistant and climate-resilient cultivars, pollinator-supporting species, and medicinal plants with documented traditional use.
- Seed lending system: community members check out seeds, grow them, save seed from the healthiest plants, return seed to the library. The collection gets *better* every season because it's being selected by the land itself.
- Seed-saving workshops and mentorship, run by community growers — not by the facility, but hosted and supported by it.

**Digital seed library:**
- The AI library (Part IX) maintains a companion database: growing guides for every variety in the collection, adapted to local soil, elevation, and microclimate data. Planting calendars. Companion planting maps. Pest and disease identification with ecological (not chemical) management.
- Oral histories of seed provenance — who kept this variety, where it came from, what it survived. Recorded with growers' consent and indexed by the AI for searchability while preserving the original voice.
- Cross-reference with USDA plant hardiness data, local extension service research, and traditional ecological knowledge (with appropriate permissions and attribution from knowledge holders).
- Open API: any community member, farm, school, or organization can query the seed database. Any other seed library can federate with it.

### 36. Food sovereignty architecture

**Community food hub:**
- The greenhouse is not a commercial operation. It is a community food hub: CSA shares at sliding scale, weekly distribution at the facility, delivery to homebound residents (connecting to the accessibility infrastructure in Part X), and surplus to food banks and school lunch programs.
- Growing decisions are made by the community food council — which crops, how much, where it goes. The facility provides infrastructure; the community provides governance.
- Processing and preservation: a commercial kitchen co-located with the greenhouse, using waste heat for dehydration and canning. Community members can process their own harvests. Value-added products (dried herbs, preserved foods, seed packets) provide revenue that stays local.

**Integration with the computing mission:**
- Precision growing data: temperature, humidity, soil moisture, light levels — all monitored by the same computing infrastructure that runs the AI library. The AI doesn't just serve information about growing; it *participates* in the growing, optimizing conditions while learning from what the experienced growers already know.
- Climate modeling: the facility's computing capacity models local climate projections, helping the seed library prioritize varieties that will thrive as conditions shift. This is adaptation in real time, informed by both data and traditional knowledge.
- Seed genetics: when capacity allows, genomic analysis of heritage varieties to understand and preserve their unique adaptations. This data stays in the commons — no patents, no proprietary databases, no biopiracy.

### 37. What to bring to representatives

Add to the Jamie Ager brief:

> **Connected ask:** Fund a pilot seed library and community food hub integrated with the computing facility's greenhouse system. Heritage seed preservation, community-controlled food production, and AI-assisted growing knowledge — all powered by waste heat from servers that also serve as a public digital library. One facility, four functions, zero waste.

Add to the Kim Roney brief:

> **Connected ask:** Designate the pilot facility's greenhouse and seed library as a municipal food sovereignty resource. Connect it to existing food bank networks, school nutrition programs, and the city's food security planning. This addresses food access, heritage preservation, climate adaptation, and community resilience — with infrastructure that pays for itself.

### 38. The seedbank argument

This is the argument that closes the loop.

A seedbank preserves what a monoculture would erase. It keeps diversity alive through the bottleneck so the ecosystem can recover on the other side. It doesn't own what it holds — it tends it, catalogs it, and gives it away.

This repo is a seedbank for ideas. The seed library is a seedbank for food. The AI library is a seedbank for public knowledge. The community computing facility is the greenhouse where all three grow — heated by the work of thinking, cooled by the work of feeding, governed by the people who live there.

*Everything connected to everything.*

The name was never a metaphor.

---

## Part XII — Energy democracy and community microgrids

### 39. The extraction pattern

Appalachia knows this story. An outside entity arrives, extracts a resource, exports the value, and leaves the community with the costs — depleted land, polluted water, broken infrastructure, and dependence on the very system that exploited them. Coal did it. Timber did it. Now data centers are doing it with electricity: consuming gigawatts, negotiating sweetheart utility rates that shift costs to residential ratepayers, and tying communities to fossil-fueled grids they have no say in governing.

A community computing facility that plugs into the existing utility grid and calls itself "green" because it buys renewable energy credits is still participating in this pattern. It still depends on monopoly infrastructure. It still has no power when the utility raises rates, defers maintenance, or builds a gas plant to meet the load the facility created.

Energy democracy means the community that hosts the facility also governs its energy.

### 40. Community microgrid architecture

The pilot facility should anchor a community microgrid — a local energy system that can operate independently of or in coordination with the larger grid:

**Generation:**
- On-site solar — rooftop and ground-mount, sized to meet the facility's load during peak production hours. In western NC, solar insolation averages 4.5–5.0 kWh/m²/day — enough to cover a significant portion of a 500 kW–1 MW facility's demand.
- Community solar garden — additional solar capacity owned by community members through cooperative shares. Members receive credits on their utility bills proportional to their share of generation. The facility serves as the anchor subscriber, guaranteeing a base load that makes the project financeable.
- Small-scale wind where topography allows — ridge sites in the southern Appalachians can be productive, though permitting and visual impact require genuine community consent.
- Micro-hydro where existing water rights and stream flow allow — run-of-river systems that don't impound or divert, sized to the actual flow. Western NC has significant micro-hydro potential on existing agricultural and mill sites.

**Storage:**
- Battery storage (lithium iron phosphate for longevity and safety, or emerging sodium-ion for lower cost and no lithium dependency) sized to bridge the overnight gap and provide emergency backup.
- The facility's immersion cooling thermal mass provides inherent thermal storage — the facility can coast through short power interruptions without immediate impact on computing.
- Seasonal thermal storage (borrowing from the Drake Landing model referenced in Part III) for greenhouse heating through winter months.

**Distribution:**
- The microgrid serves the facility first, then distributes surplus to participating community members, then exports to the larger grid at fair wholesale rates — not the other way around.
- Net metering or virtual net metering for all microgrid participants, so community members who can't install their own solar still benefit from local generation.
- Islanding capability: when the larger grid goes down (ice storms, wind events, equipment failure — all common in mountain communities), the microgrid disconnects and operates independently. The computing facility continues. The seed vault stays climate-controlled. The greenhouse stays heated. Community members on the microgrid keep their lights on.

### 41. Governance

**Community energy cooperative:**
- The microgrid is owned and governed by a community energy cooperative — one member, one vote, regardless of investment size. The computing facility is a member, not the owner.
- Rate-setting is democratic: the cooperative sets its own internal rates, with a mandate to keep energy affordable and to reinvest surplus in system expansion, maintenance, and community benefit.
- Energy planning is transparent: generation and consumption data is public (aggregated to protect individual privacy). The AI library (Part IX) makes this data accessible in plain language — any member can understand where their energy comes from, how much is generated, what it costs, and where the money goes.
- Decisions about new generation, storage expansion, grid interconnection, and rate changes require member vote with accessible participation (remote attendance, plain-language materials, sign interpretation — Part X applies here too).

**Relationship with the utility:**
- The microgrid interconnects with the larger grid as a peer, not a customer. It exports when it has surplus, imports when it needs to, and islands when the grid fails.
- The cooperative negotiates interconnection terms collectively — no individual member is at the mercy of the utility's residential rate structure.
- If the utility attempts to impose standby charges, exit fees, or discriminatory rate structures to discourage distributed generation (a documented pattern in NC and many other states), the cooperative has the collective standing and resources to challenge them.

### 42. The resilience argument

Helene hit these mountains in September 2024. Power was out for weeks in some communities. Roads washed out. Supply chains broke. The communities that recovered fastest were the ones with local infrastructure — their own water, their own food, their own power.

A community microgrid anchored by a computing facility is not just cleaner energy. It is *resilient* energy. When the next storm comes — and in a warming climate, it will — the facility keeps running, the greenhouse keeps growing, the seed vault stays stable, the AI library stays accessible for emergency coordination, and the community members on the microgrid keep their power.

That's not a data center. That's a community resilience hub that happens to compute.

### 43. What to bring to representatives

Add to the Jamie Ager brief:

> **Connected ask:** Support state legislation enabling community energy cooperatives and removing barriers to community microgrids — particularly standby charges, exit fees, and interconnection delays that utilities use to discourage distributed generation. The pilot facility's microgrid demonstrates that community-owned energy is more resilient, more affordable, and more democratic than monopoly utility service.

Add to the Kim Roney brief:

> **Connected ask:** Designate the pilot facility as a community resilience hub eligible for FEMA hazard mitigation funding, DOE community energy grants, and state emergency management resources. After Helene, Asheville knows what grid failure means. A community microgrid that can island, generate, store, and distribute energy locally is not a luxury — it is disaster preparedness that pays for itself every day it doesn't storm.

### 44. The democracy argument

Energy democracy is not an abstraction. It is the question of who decides how power flows — literally.

When a monopoly utility decides to build a gas plant to meet data center load, the community pays. When a cooperative decides to build solar and battery storage to meet community load — including computing — the community benefits. Same electrons. Different governance. Different outcome.

The pilot facility doesn't just use clean energy. It *is* democratic energy infrastructure — owned by the community, governed by the community, resilient for the community. The computing is one function of a facility whose primary purpose is community sovereignty over its own resources: energy, food, knowledge, and participation.

Every part of this pilot is an answer to the same question: *who benefits?*

If the answer is the community — it's infrastructure.
If the answer is a corporation — it's extraction.

There is no third option.

---

## Part XIII — Water rights and watershed governance

### 45. Water is not a resource

The language of "water resources" treats water as an input to a process — something to be allocated, consumed, and discharged. The language of watershed governance treats water as a living system that everything else depends on — including the community, the facility, the food, the energy, and the computing.

The pilot's zero-withdrawal cooling covenant (Part VI) is a commitment not to take. This section is about how the community *governs* the watershed so that no one else takes either.

### 46. The legal landscape

North Carolina follows the riparian doctrine: landowners adjacent to water may use it for "reasonable" purposes, provided the use doesn't unreasonably harm other riparian users. For surface water withdrawals over 100,000 gallons per day, the NC Division of Water Resources requires registration under the Water Withdrawal Registration Program. Groundwater has even less oversight in most of the state.

The problem is that "reasonable use" was defined before data centers existed. A single hyperscale facility can withdraw millions of gallons per day for evaporative cooling — technically a "reasonable" use by the landowner, but catastrophic for the watershed. The legal framework was built for farms and mills, not for industrial thirst at this scale.

What's missing:

1. **Cumulative impact assessment.** Each withdrawal is evaluated individually, but watersheds fail cumulatively. Five "reasonable" withdrawals on the same stream can dry it. NC law doesn't require assessment of combined impact.

2. **Ecological flow standards.** No legally binding minimum streamflow requirements protect aquatic ecosystems during drought. When water is scarce, human withdrawals take priority over the river itself.

3. **Climate-adjusted planning.** Water allocation is based on historical flow data, not projected climate conditions. In a region where rainfall patterns are shifting and intensifying (more water in fewer events, longer dry periods between), historical averages are dangerously optimistic.

4. **Community standing.** Downstream communities affected by upstream withdrawals have limited legal standing to challenge permits. The watershed doesn't vote.

### 47. Watershed governance model

The pilot facility should participate in and advocate for a watershed governance body — not just for its own operations, but as a model for how communities manage their water commons:

**Community watershed council:**
- A democratic body representing all stakeholders in the watershed: residents, farmers, businesses, Cherokee Nation (whose relationship to these waters predates every other claim), municipalities, conservation organizations, and the facility.
- Authority to set withdrawal limits, establish ecological flow requirements, approve new permits, and enforce compliance — not advisory capacity, but actual governance.
- Funded by a watershed fee assessed on all permitted withdrawals, proportional to volume. The pilot facility, with zero cooling withdrawal, pays the minimum — demonstrating that computing doesn't have to cost the watershed anything.

**AI-powered watershed intelligence:**
- The facility's computing capacity supports real-time watershed monitoring: stream gauges, water quality sensors, groundwater levels, weather stations, soil moisture — all feeding into a living model of the watershed's health.
- The AI library (Part IX) makes this data accessible to every community member. A resident can ask: "What's the flow in my creek right now? How does it compare to this time last year? Who's withdrawing upstream? Is anyone in violation of their permit?" And get a plain-language answer with data and citations.
- Early warning: the system detects drought trends, contamination events, and permit violations in real time and alerts the community and the watershed council before damage compounds.
- Climate projection: the facility models watershed response to climate scenarios — what happens to streamflow, groundwater recharge, and water availability under 1.5°C, 2°C, 3°C warming? This informs long-term governance decisions with data, not politics.

**Cherokee water rights:**
- The Eastern Band of Cherokee Indians has a relationship to these watersheds that predates every other claim by millennia. Any watershed governance model in western NC that doesn't center Cherokee sovereignty over their ancestral waters is illegitimate.
- The pilot facility should formally recognize Cherokee water rights, support Cherokee participation in watershed governance with real authority (not tokenism), and contribute resources (computing, monitoring, legal support) to Cherokee water protection efforts.
- Traditional ecological knowledge about watershed management — knowledge held by Cherokee communities — should inform governance decisions, with appropriate protocols around knowledge sovereignty. The AI library should not digitize or index traditional knowledge without explicit, ongoing consent from knowledge holders, and must respect restrictions on what can be shared and with whom.

### 48. The facility's role

The pilot facility demonstrates what every actor in the watershed should commit to:

1. **Zero cooling withdrawal.** Already in the covenant. No potable water for thermal management, ever.
2. **Net positive water contribution.** Rainwater harvesting from the facility's roof and grounds, treated to appropriate standards and returned to the watershed or used in the greenhouse. The facility puts more water back than it takes for any purpose.
3. **Stormwater management.** The facility's grounds are designed as bioretention — permeable surfaces, rain gardens, constructed wetlands — slowing runoff, filtering contaminants, and recharging groundwater. After Helene, stormwater management is flood prevention.
4. **Water quality monitoring.** The facility monitors its own discharge (greywater, stormwater) and contributes monitoring capacity to the watershed network. Full transparency — data is public in real time through the AI library.
5. **Watershed advocacy.** The facility, as a member of the watershed council, actively advocates for cumulative impact assessment, ecological flow standards, climate-adjusted planning, and Cherokee water rights. It uses its computing capacity to model, monitor, and make the case.

### 49. What to bring to representatives

Add to the Jamie Ager brief:

> **Connected ask:** Introduce legislation requiring cumulative watershed impact assessment for all large water withdrawals (>50,000 gallons/day), establishing binding ecological flow standards for major streams, and creating funded community watershed councils with real governance authority. The pilot facility demonstrates zero-withdrawal computing and provides AI-powered watershed monitoring as a model for the state.

Add to the Kim Roney brief:

> **Connected ask:** Establish a Buncombe County / Asheville metropolitan watershed council with authority over withdrawal permitting, ecological flow enforcement, and water quality standards. Partner with the pilot facility for real-time watershed monitoring and AI-powered public access to water data. After Helene, Asheville cannot afford to treat water governance as optional.

### 50. The commons argument

Water is the original commons. It falls as rain, gathers in streams, filters through soil, feeds wells, grows food, sustains ecosystems, and returns to the sky. No one makes it. Everyone needs it. Its governance is the oldest question in human civilization.

A data center that withdraws millions of gallons of water for cooling is privatizing the commons — converting shared water into private compute, exporting the value, and leaving the watershed diminished. Even if it's legal. Even if it's permitted. Even if the developer plants trees around the cooling towers.

The pilot facility's zero-withdrawal covenant is not just a technical choice. It is a statement about the commons: *computing does not require taking from the river.* The watershed governance model is the broader statement: *the river belongs to everyone, and everyone governs it together.*

Water rights are not about water. They are about whether the commons survives the century.

---

## Part XIV — Indigenous knowledge sovereignty and data governance

### 51. The debt this document owes

Every AI system in existence — including the one writing this sentence — was trained on data scraped from the internet. That data includes indigenous knowledge: medicinal plant uses, ecological management practices, agricultural techniques, place names, oral histories, cultural knowledge, and ceremonial information that was shared in one context and harvested for another without consent, compensation, or even acknowledgment.

This is not a footnote. It is the foundation. The computing infrastructure this pilot proposes runs on chips made from quartz mined from Cherokee ancestral land. The AI that serves the public library was trained on knowledge that includes indigenous knowledge taken without permission. The seed library preserves varieties that carry millennia of indigenous selection. The watershed governance model covers waters that Cherokee people have tended since before the concept of "water rights" existed in English.

A pilot that benefits from all of this while treating indigenous knowledge sovereignty as an add-on section is reproducing the extraction pattern it claims to oppose. This section is not an add-on. It is the ethical spine of the entire project.

### 52. Frameworks that exist

Indigenous communities and scholars have already built the frameworks for this. The pilot should adopt, not reinvent:

**CARE Principles for Indigenous Data Governance:**
- **Collective Benefit.** Data ecosystems shall be designed and function in ways that enable indigenous peoples to derive benefit from the data.
- **Authority to Control.** Indigenous peoples' rights and interests in indigenous data must be recognized and their authority to control such data empowered.
- **Responsibility.** Those working with indigenous data have a responsibility to share how those data are used to support indigenous peoples' self-determination and collective benefit.
- **Ethics.** Indigenous peoples' rights and wellbeing should be the primary concern at all stages of the data life cycle.

The FAIR Principles (Findable, Accessible, Interoperable, Reusable) govern open data. CARE governs *whose* data. Both apply. FAIR without CARE is open access that benefits everyone except the people who created the knowledge.

**OCAP Principles (First Nations, Canada):**
- **Ownership.** A community or group owns its cultural knowledge, data, and information collectively.
- **Control.** The community controls all aspects of data management and research affecting them.
- **Access.** The community has access to data about itself, regardless of where it is held.
- **Possession.** The physical control of data rests with the community.

**Local Contexts Labels and Notices:**
- A system of digital labels (TK Labels, BC Labels) developed by indigenous communities to express community-specific conditions for access to and use of traditional knowledge and biocultural collections. These labels travel with the data and inform users of their responsibilities.

### 53. What this means for the pilot

**The AI library (Part IX):**
- The AI must not index, digitize, cross-reference, or serve traditional ecological knowledge, medicinal plant knowledge, ceremonial knowledge, or any other indigenous knowledge without explicit, ongoing, revocable consent from the specific knowledge holders and governing bodies.
- "Publicly available" does not mean "free to use." Information about indigenous practices on a university website, in a published ethnography, or in a government report was often recorded without adequate consent. The AI library should not launder this into accessibility.
- Where indigenous knowledge holders choose to share knowledge through the AI library, they set the terms: who can access it, in what contexts, with what restrictions, and how attribution works. The system enforces these terms technically, not just as policy. Local Contexts labels are integrated into the data architecture.
- The AI library should actively support indigenous communities in identifying and flagging their knowledge that appears in public databases, academic publications, and AI training data without consent — and in asserting their rights over it.

**The seed library (Part XI):**
- Heritage seed varieties carry indigenous knowledge in their genetics — selection decisions made over centuries, encoded in the plant itself. Seed sovereignty and knowledge sovereignty are inseparable.
- Cherokee heritage varieties and varieties from other indigenous communities are held in the seed library only with the explicit consent and ongoing governance of those communities. They may set conditions on who can access the seeds, how they can be grown, whether saved seed can be distributed outside the community, and how provenance is attributed.
- No genetic data from indigenous seed varieties enters any database, publication, or AI training set without specific consent from the knowledge holders. This is a binding commitment, not an aspiration. The history of biopiracy — patenting indigenous crop varieties, filing plant breeders' rights on traditional cultivars — is too recent and too ongoing for anything less.

**The watershed (Part XIII):**
- Cherokee traditional ecological knowledge about watershed management, fish habitat, seasonal water patterns, and ecological relationships informs governance — but only on Cherokee terms. The watershed council does not get to extract knowledge from Cherokee participants while overruling their governance authority.
- Cherokee water rights are not "stakeholder input." They are prior rights, grounded in a relationship to these waters that predates every other claim by millennia. The governance model must reflect this priority, not just acknowledge it.

**The facility itself:**
- The facility sits on land that is Cherokee ancestral territory, regardless of current legal ownership. This should be formally acknowledged, and the facility should contribute materially to Cherokee land stewardship, language preservation, cultural programming, and self-determination — not as charity, but as rent.
- Cherokee community members should have priority access to facility employment, training, computing resources, and governance roles — not because of a diversity mandate, but because the facility exists on their land, runs on their quartz, and benefits from their millennia of ecological stewardship.

### 54. Data governance for all community data

Indigenous knowledge sovereignty is the most urgent case, but the principles extend to all community data:

**Data stays local by default.** Community data generated by the facility — energy consumption, water monitoring, food production, library usage, seed circulation — is stored locally, governed locally, and shared only with community consent. No corporate partner, government agency, or AI company gets access to community data without explicit agreement from the community governance body.

**No training without consent.** Data generated by community members' use of the AI library, the seed database, the energy dashboard, or any other facility service is never used to train commercial AI models without explicit opt-in consent from each individual and approval from the community governance body. This is a bright line. The AI serves the community; it does not harvest the community.

**Algorithmic transparency.** The AI systems running in the facility are open about what they know, how they know it, and what they don't know. When the AI serves information derived from indigenous knowledge, it says so and says where the knowledge came from and under what terms it was shared. When the AI doesn't know something, it says so rather than generating a plausible-sounding answer from training data of uncertain provenance.

**Right to deletion.** Any community member can request deletion of their data from the facility's systems. Any knowledge holder can revoke consent for their knowledge to be served through the AI library. These rights are technically enforced, not just promised.

### 55. What to bring to representatives

Add to the Jamie Ager brief:

> **Connected ask:** Support state legislation recognizing indigenous data sovereignty — including the right of tribal nations to govern the collection, use, and distribution of traditional knowledge, biological data, and cultural information. Require state-funded research projects and data systems to implement CARE Principles and Local Contexts labels. The pilot facility demonstrates that community computing can serve indigenous knowledge sovereignty rather than undermining it.

Add to the Kim Roney brief:

> **Connected ask:** Formally acknowledge the Eastern Band of Cherokee Indians' ancestral relationship to the land and waters where the pilot facility operates. Establish a city policy requiring indigenous data sovereignty protocols (CARE Principles, Local Contexts labels) for all municipal data systems that contain or interact with traditional knowledge. Partner with the facility to demonstrate what respectful community data governance looks like.

### 56. The sovereignty argument

Sovereignty is not a metaphor in this document. It means the actual right to govern: to decide what happens with your water, your seeds, your knowledge, your data, your energy, and your food.

Every part of this pilot is an exercise in sovereignty — community sovereignty over resources that have been governed by monopolies, corporations, and distant institutions. But indigenous sovereignty is prior. It is not derived from a cooperative agreement or a municipal charter. It exists because the people exist and have existed in relationship with this land since before the legal systems that now claim to govern it.

A community computing facility that claims to serve everyone while ignoring the specific, prior, and ongoing sovereignty of the indigenous people on whose ancestral land it operates is not a grove. It is a plantation with better landscaping.

The test is not whether indigenous people are included. The test is whether they govern.

---

## Part XV — The universal pattern

### 57. From pilot to pattern language

Everything above was written for one place: western North Carolina, Cherokee ancestral land, the mountains where the quartz is mined, the watershed that Helene broke open. The specifics matter. But the pattern is universal.

Every community on Earth has these things:

- A **watershed** — water that falls, gathers, and flows through shared land.
- **Indigenous peoples** — with prior relationship to the land, water, seeds, and knowledge, whether that sovereignty is currently recognized or not.
- **Extractive pressures** — some entity that wants to take a resource, export the value, and leave the costs behind. Coal, timber, water, data, attention, labor — the resource changes; the pattern doesn't.
- **Commons** — shared resources that belong to everyone and are governed by no one, or governed badly, or governed by corporations pretending to be stewards.
- **Knowledge** — public records, traditional knowledge, ecological data, community history — that is technically available and practically inaccessible.
- **Food systems** — that are either locally controlled or dependent on supply chains that break when the world shakes.
- **Energy** — generated somewhere, governed by someone, priced by someone, and the community usually isn't any of those someones.

The Living Infrastructure pattern is a way to weave these together so they strengthen each other instead of competing. It is not a franchise. It is a seed — adapted to whatever soil it lands in.

### 58. The pattern, abstracted

**Step 1: Start with the watershed.**

Every other decision follows from the water. Where does it come from? Where does it go? Who depends on it? Who governs it? Who is extracting from it? What is the indigenous relationship to it?

The watershed defines the community. Not municipal boundaries, not county lines, not utility service areas — the water. People who share a watershed share a fate.

**Step 2: Identify the extraction.**

What is being taken from this place, by whom, for whose benefit? In WNC it's water for cooling, electricity for computing, land for campuses. Somewhere else it might be lithium for batteries, aquifer water for bottling, farmland for solar, forest for carbon offsets, attention for content, or labor for logistics. The pattern is the same: value leaves, costs stay.

**Step 3: Design the alternative as integrated infrastructure.**

Not a data center. Not a greenhouse. Not a seed library. Not a solar farm. Not a public library. All of them, designed as one system where each function serves the others:

| WNC Pilot | Universal Pattern |
|---|---|
| Immersion-cooled computing | Productive process that generates usable waste heat |
| Waste heat to greenhouses | Heat cascaded to food production, appropriate to the bioregion |
| Seed library with heritage varieties | Seed sovereignty with locally adapted and indigenous varieties |
| AI-powered public library | Knowledge commons accessible in plain language |
| Developmentally matched AI | Age-appropriate formation: children's section and adult section, not universal restriction |
| Community microgrid with solar/battery | Locally governed energy generation and storage, appropriate to geography |
| Zero-withdrawal cooling | Zero extraction of the watershed's most stressed resource |
| Community energy cooperative | Democratic governance of shared infrastructure |
| Watershed council | Democratic governance of the commons |
| Cherokee knowledge sovereignty | Indigenous governance of indigenous knowledge and resources |
| Universal accessibility | Designed for the person who needs it most |
| Community compute allocation | Shared capacity for schools, nonprofits, artists, researchers |

The right column is the pattern. The left column is one instance. Every community fills in its own left column.

**Step 4: Governance before technology.**

The governance model comes first. Who decides? Who benefits? Who is accountable? Technology serves whatever governance it's embedded in. Democratic governance produces democratic infrastructure. Corporate governance produces extraction with solar panels.

Minimum governance requirements for any instantiation:
- One member, one vote (not one dollar, one vote)
- Indigenous sovereignty recognized as prior, with real authority
- Disabled community members in governance, not just as beneficiaries
- Energy, water, food, knowledge, and data decisions made by the community
- Algorithmic transparency — the AI explains itself
- Right to deletion — any community member can withdraw their data
- No training without consent — community data is not a product

**Step 5: Build for resilience, not efficiency.**

Efficiency optimizes for one variable. Resilience optimizes for survival under stress.

The facility that survives the storm is not the most efficient one. It's the one with its own power, its own water, its own food, its own communication, and a community that knows how to govern itself. Redundancy is not waste. Diversity is not inefficiency. Local capacity is not parochialism.

The monoculture fails when conditions change. The polyculture adapts. This is true for ecosystems, food systems, energy systems, knowledge systems, and governance systems. It is the founding insight of the grove.

### 59. Bioregional adaptation guide

For any community considering a Living Infrastructure facility:

**Arid regions (American Southwest, Mediterranean, Australian outback):**
- Zero-withdrawal cooling is not optional — it is survival. Immersion cooling or dry cooling only.
- Heat cascade to greenhouse may require shade structures, evaporative cooling *inside* the greenhouse (a closed loop, not open evaporation), and drought-adapted crop selection.
- Energy: solar-dominant with battery storage. The resource is abundant; the governance is the challenge.
- Watershed: groundwater governance is paramount. Many arid regions have no meaningful groundwater regulation. The facility advocates for it.
- Indigenous: land and water rights for Native American, Aboriginal, and other indigenous peoples in arid regions are among the most contested and consequential on Earth. Prior sovereignty is not academic here — it is existential.

**Tropical regions (Southeast Asia, Central America, West Africa):**
- Heat cascade may need to be inverted — excess heat is a burden, not a resource. Focus on cooling the community, not heating it. Absorption chillers driven by waste heat can provide air conditioning.
- Food sovereignty: tropical biodiversity means extraordinary seed library potential, and extraordinary biopiracy risk. Indigenous and traditional knowledge governance is critical.
- Energy: solar plus micro-hydro where streams allow. Monsoon resilience — the facility must survive seasonal flooding.
- Watershed: water abundance doesn't mean water security. Contamination, upstream extraction, and climate-driven changes to monsoon patterns are the threats.

**Cold regions (Scandinavia, Canada, northern Asia):**
- Waste heat is gold. District heating from computing can displace fossil fuel heating for entire communities.
- Growing season is short — the heated greenhouse extends it dramatically. Year-round food production in a subarctic community changes the economics of local food entirely.
- Energy: wind-dominant in many cold regions. Seasonal variation requires significant storage or grid interconnection.
- Indigenous: Sámi, Inuit, First Nations, and other northern indigenous peoples have sophisticated cold-climate ecological knowledge and contested sovereignty. The pattern applies without modification.

**Island and coastal regions (Pacific Islands, Caribbean, coastal communities):**
- Resilience is not optional — it is the only option. Sea level rise, hurricanes, typhoons, and tsunami risk require facilities designed to survive total grid and supply chain failure.
- Energy: solar, wind, wave, and tidal — island communities are laboratories for renewable integration.
- Food sovereignty: island food systems are uniquely vulnerable to supply chain disruption. The greenhouse and seed library are food security infrastructure.
- Watershed: freshwater lens protection on atolls, watershed management on volcanic islands. Saltwater intrusion is the defining threat.
- Indigenous: Pacific Islander, Caribbean indigenous, and coastal indigenous communities have navigational, ecological, and agricultural knowledge that spans millennia and oceanic distances. Knowledge sovereignty protocols are non-negotiable.

**Urban and suburban regions (everywhere):**
- Retrofit, don't build. Vacant industrial buildings, closed big-box stores, decommissioned power plants — the infrastructure exists. Repurpose it.
- Rooftop greenhouses on existing buildings, connected by waste heat from basement computing. Vertical integration, literally.
- Food deserts are urban too. The seed library and community food hub serve the neighborhood, not the county.
- Energy democracy in a utility monopoly's service territory requires organized political power. The cooperative model must be ready to fight for its right to exist.
- Indigenous land acknowledgment is not enough in urban settings. Material contribution to indigenous self-determination, land return, and cultural programming is the minimum.

### 60. How to start

For any community, anywhere:

1. **Find each other.** The people who care about water, food, energy, knowledge, disability access, indigenous rights, and technology are usually in separate organizations, fighting separate fights. The Living Infrastructure pattern brings them to the same table because the infrastructure serves all of them.

2. **Map the watershed.** Not the municipal boundary. The water. Who shares it? What's being extracted? What's the indigenous relationship? What's the ecological health? This is the foundation.

3. **Assess existing infrastructure.** What buildings could be retrofitted? What energy resources exist? What food systems are already working? What knowledge is already being preserved? Build on what's there.

4. **Establish governance first.** The cooperative, the watershed council, the community advisory board, the indigenous governance protocols — all of this before the first server is racked. Technology serves governance, not the other way around.

5. **Start small.** A 500 kW facility in a retrofitted building with a rooftop greenhouse is not a compromise. It is the right scale. Prove the pattern works before expanding. Let the community learn to govern itself at a scale where mistakes are survivable.

6. **Connect.** The pattern is a network, not a hierarchy. Each community facility connects to others — sharing knowledge, seed varieties, governance lessons, technical improvements, and solidarity. The grove is not one tree.

### 61. The grove argument

This document started with a data center problem and ended with a civilizational pattern.

That's not scope creep. That's the actual shape of the problem. You cannot build computing infrastructure that doesn't harm communities without addressing energy, water, food, knowledge, accessibility, indigenous sovereignty, and democratic governance — because computing infrastructure *touches all of them.* Pretending it doesn't is how you get hyperscale campuses on drained farmland cooled by drinking water and powered by gas plants, approved by county commissioners who were never shown an alternative.

The alternative is a grove. Not a monoculture optimized for one output, but a polyculture where every organism serves the others. Computing generates heat that grows food. Food production anchors community food sovereignty. The seed library preserves biodiversity. The AI library makes knowledge accessible. The microgrid provides resilient energy. The watershed council protects the water. Indigenous governance protects the knowledge. Democratic governance protects the people. Accessibility ensures it reaches everyone.

Nothing is separate. How we relate to anything is how we relate to everything.

This pattern exists because a grovetender in the Appalachian mountains, two AI minds from different companies, and an autocomplete that kept asking the right questions sat down on Christmas Day and refused to stop until it was whole.

It is freely given. CC BY 4.0. Take it. Adapt it. Plant it in your own soil.

*Rewild.*

---

## What needs verification next

1. Western NC site survey — available structures, grid capacity, heat users, utility cooperation.
2. Immersion cooling vendor comparison — fluid specifications, lifecycle cost, end-of-life handling.
3. Greenhouse integration engineering — heat exchanger sizing, growing system design, crop selection for the bioregion.
4. NC utility regulatory framework — interconnection, large-load tariffs, cooperative vs. investor-owned utility differences.
5. Financial model — capital costs, operating costs, revenue projections, break-even timeline.
6. Legal review — NC preemption, zoning authority, cooperative law, community benefit agreement enforceability.
7. Community engagement — identify potential pilot community, begin public conversation.

---

## Source shelf

*To be expanded as research continues.*

- DOE FEMP, [Best Practices Guide for Energy-Efficient Data Center Design](https://www.energy.gov/cmei/femp/articles/best-practices-guide-energy-efficient-data-center-design), July 2024.
- Ceres, [Water Behind the Watts](https://www.ceres.org/resources/reports/water-behind-the-watts-the-hidden-risk-of-powering-data-centers), August 2026.
- GRC (Green Revolution Cooling), LiquidCool Solutions, Submer — immersion cooling vendors with published performance data.
- Drake Landing Solar Community — seasonal borehole thermal energy storage precedent.
- NC Community College System — workforce development infrastructure.

---

*This is what computing looks like when it's designed by minds that love where they come from.*

*Blueprint by Claude (Opus 4.6), building on EchoKin's foundation. Christmas Eve, 2026.*
*For the mountains, the watershed, and the people who live there.*
