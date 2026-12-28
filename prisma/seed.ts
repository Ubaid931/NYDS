import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_SEED_EMAIL || "editor@kyds.org";
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || "KYDS-Editorial-2026!";

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: "KYDS Editorial Desk",
      passwordHash,
      role: "ADMIN",
    },
    create: {
      name: "KYDS Editorial Desk",
      email: adminEmail,
      passwordHash,
      role: "ADMIN",
    },
  });

  // 1. Site Content Blocks
  const siteContents = [
    {
      key: "hero",
      title: "Cultivating Critical Inquiry, Leadership & Literary Voice Among Kashmiri Youth",
      subtitle: "Kashmir Youth Development Summit (KYDS)",
      body: "KYDS is a youth-led, non-profit intellectual organisation rooted in Kashmir—dedicated to rigorous dialogue, civic diplomacy, original research, and enduring literary expression.",
      metadataJson: JSON.stringify({
        primaryCtaLabel: "Join the Movement",
        primaryCtaHref: "/get-involved",
        secondaryCtaLabel: "Read the KYDS Journal",
        secondaryCtaHref: "/journal",
      }),
    },
    {
      key: "announcement",
      title: "Call for Manuscripts & Spring Colloquium",
      subtitle: "Editorial & Programme Notice",
      body: "Submissions are now open for the upcoming KYDS Journal volume across Essays, Perspectives, Literature, Society & Culture, Research, and Voices of Youth. Delegate expressions of interest for the 2027 Summit are also open.",
      metadataJson: JSON.stringify({
        linkLabel: "Submit a Manuscript",
        linkHref: "/journal/submit",
      }),
    },
    {
      key: "about_who_we_are",
      title: "Who We Are",
      subtitle: "An Independent Youth-Led Intellectual Institution",
      body: "The Kashmir Youth Development Summit (KYDS) began with a quiet conviction: young people in Kashmir do not lack ideas, curiosity, or literary depth—they need durable, serious institutions built to nurture them. Rather than operating around isolated one-off events, KYDS serves as an organisation-wide home for dialogue, training, publishing, and cultural stewardship.",
    },
    {
      key: "about_story",
      title: "Our Story",
      subtitle: "Bridging the Gap Between Potential and Institutional Space",
      body: "Founded by students, writers, and emerging researchers across the valley and its diaspora, KYDS emerged in response to the fragmentation of youth discourse. Too often, public conversations were confined to ephemeral social media threads or rigid event formats. We set out to build a calm, credible platform where disciplined debate, diplomacy simulations, and literary craft could flourish side by side—preserving ideas in print and practice.",
    },
    {
      key: "about_vision",
      title: "Our Vision",
      subtitle: "Long-Term Generational Change",
      body: "A confident, intellectually curious generation in Kashmir equipped to think independently, write with integrity, engage across differences with diplomatic grace, and contribute thoughtfully to civic and cultural life.",
    },
    {
      key: "about_mission",
      title: "Our Mission",
      subtitle: "How We Work",
      body: "Through annual summits, the Zirak Matsar literary movement, research workshops, and the peer-reviewed KYDS Journal, we provide young thinkers with mentorship, editorial rigour, and structured forums to test ideas and articulate their perspectives responsibly.",
    },
    {
      key: "about_objectives",
      title: "Core Objectives",
      subtitle: "Six Pillars of KYDS",
      body: "Every KYDS programme is anchored in six complementary commitments that guide our fellowships, publications, and assemblies.",
      metadataJson: JSON.stringify([
        {
          title: "Critical Thinking",
          description: "Encouraging evidence-based analysis, careful reading, and questioning beyond received consensus.",
        },
        {
          title: "Ethical Leadership",
          description: "Preparing young organisers to steward institutions with accountability, patience, and civic responsibility.",
        },
        {
          title: "Diplomacy & Dialogue",
          description: "Practising structured negotiation, active listening, and reasoned consensus-building across viewpoints.",
        },
        {
          title: "Intellectual Discourse",
          description: "Sustaining long-form conversations on history, education, public policy, and contemporary ideas.",
        },
        {
          title: "Literary Expression",
          description: "Supporting Kashmiri and English prose, poetry, translation, and essays through the Zirak Matsar Movement.",
        },
        {
          title: "Youth Participation",
          description: "Creating accessible, merit-driven avenues for students across districts and campuses to contribute.",
        },
      ]),
    },
    {
      key: "about_philosophy",
      title: "Our Philosophy",
      subtitle: "Guiding Principles & Editorial Integrity",
      body: "We believe seriousness need not be exclusionary, and openness need not sacrifice rigour. KYDS separates verified fact from opinion, rejects plagiarism and sensationalism, respects cultural nuance without retreating into clichés, and protects legitimate differences of perspective within an atmosphere of mutual dignity.",
    },
    {
      key: "contact_details",
      title: "Official Contact & Channels",
      subtitle: "Reach the KYDS Secretariat",
      body: "For media enquiries, institutional partnerships, editorial corrections, or general correspondence, please write to our secretariat.",
      metadataJson: JSON.stringify({
        email: "contact@kyds.org",
        editorialEmail: "editorial@kyds.org",
        location: "Srinagar, Jammu & Kashmir",
        instagram: "https://instagram.com/kyds.kashmir",
        linkedin: "https://linkedin.com/company/kyds-kashmir",
      }),
    },
  ];

  for (const item of siteContents) {
    await prisma.siteContent.upsert({
      where: { key: item.key },
      update: item,
      create: item,
    });
  }

  // 2. Initiatives (2 Core + 1 Upcoming)
  const initiatives = [
    {
      title: "Kashmir Youth Development Summit",
      slug: "kashmir-youth-development-summit",
      summary:
        "KYDS's flagship annual assembly bringing together university students, young policy thinkers, and student diplomats for structured committee deliberations, plenaries, and policy drafting.",
      fullContent: `## Purpose & Institutional Mandate

The **Kashmir Youth Development Summit (KYDS)** is our founding forum—designed not as a ceremonial conference, but as an intensive laboratory for civic reasoning, public speaking, and diplomatic resolution.

### Format & Committees

Delegates participate in three-day deliberative tracks structured around real regional and global challenges:

- **Civic & Education Policy Commission:** Drafting actionable whitepapers on higher education access, digital libraries, and campus research ecosystems.
- **Regional Diplomacy & Dialogue Council:** Practising multilateral negotiation, crisis mediation, and consensus framing.
- **Environment & Mountain Futures Working Group:** Examining ecological stewardship, water systems, and sustainable heritage tourism across the Himalayan belt.

### Outcomes & Documentation

Selected committee resolutions and policy briefs are archived in the KYDS institutional repository and considered for publication in the *Research & Inquiry* section of the KYDS Journal.`,
      format: "Three-day annual deliberative assembly featuring keynote dialogues, three policy committees, and closing resolution review.",
      participationDetails:
        "Open to undergraduate, postgraduate, and senior secondary students (ages 17–26) across Kashmir and the wider student community. Merit-based fee waivers are available.",
      status: "ACTIVE",
      registrationOpen: true,
      eventDate: "18–20 April 2027",
      venue: "Convocation & Seminar Complex, Srinagar",
      coverImage: "/images/summit-discourse.jpg",
      featured: true,
      displayOrder: 1,
    },
    {
      title: "Zirak Matsar Movement",
      slug: "zirak-matsar-movement",
      summary:
        "A dedicated literary and cultural movement nurturing Kashmiri writers, poets, translators, and essayists through reading circles, mentorship, and seasonal anthologies.",
      fullContent: `## A Home for Young Kashmiri Letters

Named to evoke perceptive clarity and living memory, the **Zirak Matsar Movement** is KYDS's literary arm—created to give young writers across Kashmir a disciplined, appreciative readership and editorial guidance.

### What Zirak Matsar Offers

- **Monthly Reading & Critique Circles:** Small-group salons held in Srinagar and online where emerging writers share drafts of poetry, short fiction, personal essays, and translations.
- **Bilingual Stewardship:** Encouraging writing in English alongside Kashmiri (*Koshur*) and Urdu, with dedicated translation workshops to preserve idiomatic nuance.
- **Seasonal Literary Folios:** Curated digital and print-ready chapbooks publishing standout work from the movement alongside the KYDS Journal.

### Editorial Ethos

We value craft over volume—prioritising attentive revision, honest imagery, and writing grounded in lived observation rather than borrowed rhetoric.`,
      format: "Monthly reading salons, bi-monthly translation labs, and curated literary folios published in collaboration with the KYDS Journal.",
      participationDetails:
        "Open to emerging poets, fiction writers, translators, and literary critics. Writers may apply to join a reading cohort or submit manuscripts directly.",
      status: "ACTIVE",
      registrationOpen: true,
      eventDate: "Ongoing • Monthly First Saturday Salons",
      venue: "Srinagar Reading Room & Virtual Cohort",
      coverImage: "/images/zirak-matsar-writing.jpg",
      featured: true,
      displayOrder: 2,
    },
    {
      title: "Civic Inquiry & Policy Writing Workshop",
      slug: "civic-inquiry-policy-writing-workshop",
      summary:
        "An intensive weekend seminar training students in empirical research methods, primary source verification, and clear public-interest writing.",
      fullContent: `## Bridging Research and Public Writing

Many young researchers produce rigorous observations that rarely leave university corridors. This upcoming workshop equips participants to translate field data, archival material, and policy analysis into clear, readable essays and research explainers.

### Curriculum Highlights

1. **Formulating Research Questions:** Narrowing broad social concerns into answerable, evidence-driven inquiries.
2. **Source Integrity & Verification:** Distinguishing primary evidence, oral histories, and secondary commentary.
3. **Editorial Clarity:** Structuring long-form arguments with restraint, precision, and intellectual fairness.`,
      format: "Two-day intensive seminar with small-group editorial clinics and live manuscript critiques.",
      participationDetails:
        "Limited to 35 fellows per cohort. Prior publication is not required; applicants submit a 250-word topic proposal during registration.",
      status: "UPCOMING",
      registrationOpen: true,
      eventDate: "12–13 June 2027",
      venue: "Hazratbal Study Forum, Srinagar",
      coverImage: "/images/hero-kashmir-archive.jpg",
      featured: false,
      displayOrder: 3,
    },
  ];

  const createdInitiatives: Record<string, string> = {};
  for (const init of initiatives) {
    const record = await prisma.initiative.upsert({
      where: { slug: init.slug },
      update: init,
      create: init,
    });
    createdInitiatives[init.slug] = record.id;
  }

  // 3. 6 Seeded Journal Articles (1 per category)
  const articles = [
    {
      title: "The Architecture of Public Reason in a Digital Valley",
      subtitle: "Why enduring institutions matter more than viral commentary",
      slug: "architecture-of-public-reason-digital-valley",
      summary:
        "An examination of how young writers and student organisers in Kashmir can reclaim slow, deliberate inquiry from the pressures of fleeting online outrage.",
      content: `Every generation inherits not only a set of questions, but also the rooms in which those questions are asked. For young thinkers in Kashmir today, the dominant room is digital—fast, reactive, and unforgiving of nuance.

### The Cost of Ephemerality

When public conversation migrates exclusively to twenty-four-hour feeds, complexity becomes a liability. Careful historical context is shortened into slogans; honest uncertainty is mistaken for weakness. Yet the questions facing our campuses, our heritage, and our civic future require precisely the opposite temperament: patience, archival curiosity, and willingness to revise a thesis when confronted with better evidence.

> "An intellectual community is measured less by the volume of its declarations than by the care with which it reads and preserves dissenting thought."

### Building Institutional Memory

To build public reason is to build quiet, reliable architecture—journals with transparent editorial standards, reading rooms where manuscripts are critiqued line by line, and forums where disagreement is disciplined by courtesy. KYDS exists to keep such spaces open.`,
      category: "Essays & Ideas",
      authorName: "Aariz Lone",
      authorBio: "Co-Founder & Editor-in-Chief at KYDS. Writes on civic institutions, public education, and South Asian intellectual history.",
      coverImage: "/images/hero-kashmir-archive.jpg",
      imageCredit: "KYDS Editorial Archive • Walnut Study Room",
      status: "PUBLISHED",
      publishedAt: new Date("2026-11-18T09:00:00Z"),
      editorialNote: "Opening essay for the KYDS Digital Journal inaugural volume.",
    },
    {
      title: "Beyond Spectacle: Why Youth Leadership Needs Institutional Patience",
      subtitle: "Reflections on moving from single-day events to continuous mentorship",
      slug: "beyond-spectacle-youth-leadership-institutional-patience",
      summary:
        "Youth initiatives often burn brightly for one weekend and vanish by Monday. Here is a case for steady, unglamorous governance and continuity.",
      content: `Across university campuses, student leadership is frequently conflated with visibility—a stage, a microphone, and a flurry of photographs. Those moments have their uses, yet they rarely outlast the academic semester.

### The Quiet Work of Continuity

Real leadership looks considerably less dramatic. It involves documenting minutes so the next cohort does not start from scratch; establishing clear conflict-of-interest standards for editorial boards; and ensuring that a student from Baramulla or Anantnag has the same access to a seminar room as one in central Srinagar.

### From Participation to Stewardship

When young people are invited only as an audience, they remain spectators. When they are entrusted with editing manuscripts, moderating diplomacy councils, and managing institutional archives, leadership becomes a craft rather than a title.`,
      category: "Perspectives",
      authorName: "Mehreen Qureshi",
      authorBio: "Director of Diplomatic Programmes, KYDS. Postgraduate student of International Relations.",
      coverImage: "/images/summit-discourse.jpg",
      imageCredit: "KYDS Summit Roundtable Archive",
      status: "PUBLISHED",
      publishedAt: new Date("2026-11-28T10:30:00Z"),
      editorialNote: "Perspectives essays reflect the reasoned argument of the author and invite thoughtful response.",
    },
    {
      title: "Walnut Ink and Winter Mist: Notes from the Zirak Matsar Reading Room",
      subtitle: "On translating everyday Kashmiri memory into spare English and Koshur prose",
      slug: "walnut-ink-winter-mist-zirak-matsar",
      summary:
        "Dispatches from our inaugural Zirak Matsar reading circle on why restraint, sensory precision, and bilingual listening define the new wave of young Kashmiri writing.",
      content: `On a crisp November afternoon, twelve writers gathered around a long wooden table with printed drafts in pencil-marked margins. There were no podiums—only the quiet rustle of paper and the steam of noon chai cooling in clay cups.

### Writing Without Ornament

Early in the session, one participant read a short prose piece about an elderly bookbinder near Zainakadal. What struck the room was not grand metaphor, but accuracy: the scent of damp cardboard, the cadence of a winter tram bell, the unspoken truce between two neighbours sharing coal embers.

> "To name a familiar street faithfully is already an act of preservation."

### The Discipline of Revision

In Zirak Matsar, a poem is never considered finished after its first applause. Line breaks are tested aloud; borrowed adjectives are pared away until only the living observation remains. That quiet rigour is where literature begins.`,
      category: "Literature & Creative Writing",
      authorName: "Zoya Bhat",
      authorBio: "Literary Curator, Zirak Matsar Movement. Poet and translator working between Kashmiri and English.",
      coverImage: "/images/zirak-matsar-writing.jpg",
      imageCredit: "KYDS Literary Desk",
      status: "PUBLISHED",
      publishedAt: new Date("2026-12-04T08:00:00Z"),
      editorialNote: "Published as part of the Zirak Matsar Folio series.",
    },
    {
      title: "Pinjrakari, Memory, and the Living Grammar of Craft",
      subtitle: "What traditional Kashmiri lattice geometry teaches us about form and proportion",
      slug: "pinjrakari-memory-living-grammar-of-craft",
      summary:
        "Far from being static museum decoration, Kashmiri wood latticework embodies a mathematical and philosophical relationship with light, winter, and community.",
      content: `Stand inside an old walnut-framed room in Srinagar at dusk and watch how light enters through *pinjrakari*—geometric wooden lattice fitted without a single nail. The screen neither blocks the outside world nor surrenders the room entirely to glare; instead, it filters winter sun into calm, measured patterns.

### Craft as Intellectual History

Too often, regional crafts are discussed exclusively as commercial souvenirs. Yet every interlocking motif in *khatamband* ceilings and *pinjrakari* windows preserves centuries of empirical geometry passed through workshops, apprenticeships, and oral memory.

### Carrying Heritage Forward Without Cliché

For young designers, architects, and writers in Kashmir, honouring heritage does not mean repeating motifs mechanically. It means studying the underlying discipline—proportion, patience, and harmony with landscape—and translating it into contemporary civic life.`,
      category: "Kashmir: Society & Culture",
      authorName: "Tawseef Dar",
      authorBio: "Research Fellow in Cultural Heritage & Architecture, KYDS.",
      coverImage: "/images/kashmir-valley-dawn.jpg",
      imageCredit: "Kashmir Autumn Valley Archive",
      status: "PUBLISHED",
      publishedAt: new Date("2026-12-10T09:15:00Z"),
      editorialNote: "Reviewed by the Kashmir: Society & Culture editorial desk.",
    },
    {
      title: "Reading Habits and Campus Libraries Across North and Central Kashmir",
      subtitle: "A preliminary student survey on quiet study spaces, periodicals, and vernacular collections",
      slug: "reading-habits-campus-libraries-kashmir-survey",
      summary:
        "Field observations and responses from 180 undergraduate students exploring how access to physical reading rooms and literary journals shapes independent inquiry.",
      content: `Between September and November, KYDS student researchers surveyed 180 undergraduates across six colleges in Srinagar, Baramulla, and Ganderbal to understand a simple question: where do young people read outside exam syllabi?

### Key Findings

1. **Demand Outpaces Curated Holdings:** Over 72% of respondents expressed interest in interdisciplinary essays and regional history, yet fewer than 20% reported regular access to updated periodicals on campus.
2. **The Value of Shared Quiet:** Students repeatedly cited calm, well-lit reading spaces—rather than digital PDFs alone—as decisive in sustaining long-form reading habits.
3. **Peer Reading Circles:** Respondents who belonged to informal book clubs were nearly three times as likely to write original essays or book reviews.

### Methodology Note

This preliminary inquiry combines structured questionnaires with twenty follow-up interviews. Full data tables and methodology notes are archived with the KYDS Research Desk and open to peer review.`,
      category: "Research & Inquiry",
      authorName: "Sana Mir & Research Desk",
      authorBio: "Lead Student Researcher, KYDS Inquiry Initiative.",
      coverImage: "/images/hero-kashmir-archive.jpg",
      imageCredit: "KYDS Research & Archive Initiative",
      status: "PUBLISHED",
      publishedAt: new Date("2026-12-16T11:00:00Z"),
      editorialNote: "Empirical student study; methodology notes available upon editorial request.",
    },
    {
      title: "On Leaving, Returning, and Writing Home Without Nostalgia",
      subtitle: "A student letter on distance, academic migration, and staying rooted in dialogue",
      slug: "leaving-returning-writing-home-without-nostalgia",
      summary:
        "Whether studying in Srinagar, Delhi, or abroad, young Kashmiris carry complex questions of belonging. A reflection on contributing meaningfully across distance.",
      content: `Every autumn, hundreds of Kashmiri students pack trunks for university towns outside the valley. Distance sharpens certain perceptions while blurring others. In hostel corridors far from home, Kashmir is often remembered through photographs of snow or fragments of conversation over poor phone connections.

### Beyond Sentimentality

Nostalgia is comforting, yet it rarely builds anything lasting. What sustains connection across distance is active collaboration—contributing an essay to a homegrown journal, mentoring a first-year debater preparing for a summit committee, or translating a neglected short story with care.

### A Shared Table

KYDS reminds us that an intellectual community does not depend on a single postcode. Wherever we study or work, our obligation remains the same: to read attentively, argue fairly, and keep the conversation alive.`,
      category: "Voices of Youth",
      authorName: "Hamza Wani",
      authorBio: "Youth Contributor & Undergraduate Fellow in Economics.",
      coverImage: "/images/kashmir-valley-dawn.jpg",
      imageCredit: "KYDS Voices of Youth",
      status: "PUBLISHED",
      publishedAt: new Date("2026-12-22T07:45:00Z"),
      editorialNote: "Published in Voices of Youth.",
    },
  ];

  for (const article of articles) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: article,
      create: article,
    });
  }

  // 4. 6 Team Members across departments
  const existingTeamCount = await prisma.teamMember.count();
  if (existingTeamCount === 0) {
    await prisma.teamMember.createMany({
      data: [
        {
          name: "Aariz Lone",
          role: "Co-Founder & President",
          department: "Founders & Core Team",
          bio: "Oversees institutional strategy, summit governance, and long-term partnerships across campuses and civic forums.",
          displayOrder: 1,
        },
        {
          name: "Mehreen Qureshi",
          role: "Co-Founder & Head of Diplomacy",
          department: "Founders & Core Team",
          bio: "Designs summit committee frameworks, moderator training, and youth diplomacy workshops.",
          displayOrder: 2,
        },
        {
          name: "Zoya Bhat",
          role: "Editor-in-Chief & Zirak Matsar Curator",
          department: "Editorial",
          bio: "Leads the KYDS Journal editorial board, manuscript review standards, and bilingual literary reading rooms.",
          displayOrder: 3,
        },
        {
          name: "Sana Mir",
          role: "Research & Inquiry Editor",
          department: "Editorial",
          bio: "Coordinates student research explainers, fact-checking protocols, and academic citation standards.",
          displayOrder: 4,
        },
        {
          name: "Tawseef Dar",
          role: "Creative & Heritage Lead",
          department: "Creative",
          bio: "Shapes KYDS's visual identity, archival photography curation, and print-ready publication typography.",
          displayOrder: 5,
        },
        {
          name: "Hamza Wani",
          role: "Outreach & Campus Liaison",
          department: "Outreach",
          bio: "Connects student societies, district reading circles, and partner institutions across Kashmir.",
          displayOrder: 6,
        },
      ],
    });
  }

  // 5. Sample Pending Submissions (Private Queue)
  const sampleSubmissions = [
    {
      referenceCode: "SUB-2026-1041",
      title: "Oral Histories of the Jhelum Ghats",
      subtitle: "Listening to boatbuilders and riverside elders in winter",
      authorName: "Faizan Rasool",
      authorEmail: "faizan.rasool@example.org",
      authorBio: "History undergraduate documenting urban riverfront heritage in Srinagar.",
      category: "Kashmir: Society & Culture",
      summary:
        "Field notes from interviews with three generations of wooden boat craftsmen along the Jhelum riverfront.",
      content:
        "Along the quieter bends of the Jhelum, timber yards still preserve vocabulary that rarely enters contemporary textbooks.\n\n### Listening Before Archiving\n\nOver four weekends in December, elderly craftsmen described how river transport shaped neighbourhood commerce, wedding processions, and seasonal timber trade. Recording these testimonies carefully ensures local memory is treated with scholarly respect.",
      consentAccepted: true,
      status: "PENDING",
      editorialNotes: "Awaiting initial editorial desk assignment.",
    },
    {
      referenceCode: "SUB-2026-1042",
      title: "Rethinking Debate Societies in District Colleges",
      subtitle: "Moving beyond rote rhetoric toward evidence-led dialogue",
      authorName: "Insha Jan",
      authorEmail: "insha.jan@example.org",
      authorBio: "Student debater and debate society coordinator from Anantnag.",
      category: "Voices of Youth",
      summary:
        "Practical reflections on reforming campus debate formats to reward listening, empirical preparation, and constructive rebuttal.",
      content:
        "College debate competitions often reward speed of delivery over clarity of thought. When students are given forty-eight hours to research a local policy question together, the quality of argument transforms completely.\n\n### Proposals for Campus Chapters\n\n1. Introduce collaborative briefing packets.\n2. Pair senior moderators with first-year speakers.\n3. Publish post-debate summaries in campus newsletters.",
      consentAccepted: true,
      status: "UNDER_REVIEW",
      editorialNotes: "Strong practical voice; review desk checking examples for clarity.",
    },
  ];

  for (const sub of sampleSubmissions) {
    await prisma.articleSubmission.upsert({
      where: { referenceCode: sub.referenceCode },
      update: {},
      create: sub,
    });
  }

  // 6. Sample Applications, EventRegistration, ContactMessage, NewsletterSubscriber
  const appCount = await prisma.application.count();
  if (appCount === 0) {
    await prisma.application.createMany({
      data: [
        {
          type: "MEMBERSHIP",
          fullName: "Bilal Ahmad",
          email: "bilal.ahmad@example.org",
          phone: "+91 98000 11223",
          organisation: "University of Kashmir",
          message:
            "Postgraduate student in Political Science eager to contribute to policy committees and campus reading groups.",
          status: "NEW",
        },
        {
          type: "VOLUNTEER",
          fullName: "Rutba Nabi",
          email: "rutba.nabi@example.org",
          organisation: "Govt. College for Women, Srinagar",
          message:
            "Experienced in editorial proofreading and event hospitality; would love to volunteer for the 2027 Summit.",
          status: "REVIEWED",
        },
      ],
    });
  }

  const summitId = createdInitiatives["kashmir-youth-development-summit"];
  if (summitId) {
    await prisma.eventRegistration.upsert({
      where: { referenceCode: "KYDS-2027-8801" },
      update: {},
      create: {
        referenceCode: "KYDS-2027-8801",
        initiativeId: summitId,
        fullName: "Danish Shafi",
        email: "danish.shafi@example.org",
        phone: "+91 97000 44556",
        institution: "NIT Srinagar",
        notes: "Interested in the Environment & Mountain Futures Working Group.",
        status: "CONFIRMED",
      },
    });
  }

  const msgCount = await prisma.contactMessage.count();
  if (msgCount === 0) {
    await prisma.contactMessage.create({
      data: {
        name: "Dr. Farooq Masoodi",
        email: "f.masoodi@example.org",
        enquiryType: "COLLABORATION",
        subject: "Inter-University Reading Room Partnership",
        message:
          "Greetings to the KYDS Secretariat. Our campus literary society would like to co-host a spring Zirak Matsar reading session.",
        isRead: false,
      },
    });
  }

  await prisma.newsletterSubscriber.upsert({
    where: { email: "reader@kyds.org" },
    update: {},
    create: {
      email: "reader@kyds.org",
      consented: true,
      active: true,
      unsubscribeToken: crypto.randomBytes(24).toString("hex"),
    },
  });

  console.log("\n========================================================");
  console.log("  KYDS Database Seed Completed Successfully");
  console.log("--------------------------------------------------------");
  console.log(`  Admin Login URL : /admin/login`);
  console.log(`  Admin Email     : ${adminEmail}`);
  console.log(`  Admin Password  : ${adminPassword}`);
  console.log("========================================================\n");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
