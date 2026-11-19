import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('[Seed] Starting database seed with inclusive, real-world content...');

  // Remove obsolete school-specific articles
  const obsoleteSlugs = [
    'what-to-say-when-a-friend-is-hurting',
    'dealing-with-hurtful-rumors-or-being-judged',
    'how-to-say-no-and-set-healthy-boundaries',
  ];
  await prisma.article.deleteMany({ where: { slug: { in: obsoleteSlugs } } });

  // 1. Create or Update Spaces
  const spacesData = [
    {
      slug: 'support',
      name: 'Support Space',
      tagline: 'Private solace, coping strategies, and crisis care',
      description:
        'A safe, judgment-free space offering practical advice and verified support contacts for anyone feeling hurt, excluded, or labeled.',
      orderIndex: 1,
      isActive: true,
    },
    {
      slug: 'allies',
      name: "Allies' Space",
      tagline: 'Active solidarity and safe bystander action',
      description:
        'Learn realistic ways to stand up for friends, intervene safely without violence, and practice empathetic communication.',
      orderIndex: 2,
      isActive: true,
    },
    {
      slug: 'learning',
      name: 'Learning & Change',
      tagline: 'Critical self-inquiry and unlearning bias',
      description:
        'Explore how social stereotypes form, why hurtful nicknames stick, and how small shifts in perspective change our communities.',
      orderIndex: 3,
      isActive: true,
    },
  ];

  const spaces = {};
  for (const s of spacesData) {
    spaces[s.slug] = await prisma.space.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }

  // 2. Create or Update Categories (Broad & Inclusive)
  const categoriesData = [
    // Support Categories
    {
      spaceId: spaces.support.id,
      slug: 'friendship-community',
      name: 'Friendships & Social Circles',
      description: 'Navigating changing friend circles, feeling left out, and social anxiety.',
      orderIndex: 1,
    },
    {
      spaceId: spaces.support.id,
      slug: 'family-expectations',
      name: 'Family & Cultural Pressure',
      description: 'Handling comparison, family expectations, and setting boundaries with relatives.',
      orderIndex: 2,
    },
    {
      spaceId: spaces.support.id,
      slug: 'workplace-career',
      name: 'Workplace & Career',
      description: 'Navigating office politics, lunch cliques, and being overlooked at work.',
      orderIndex: 3,
    },
    {
      spaceId: spaces.support.id,
      slug: 'mental-peace',
      name: 'Personal Peace & Mental Wellness',
      description: 'Overcoming rumors, negative self-talk, and emotional burnout.',
      orderIndex: 4,
    },

    // Allies Categories
    {
      spaceId: spaces.allies.id,
      slug: 'everyday-bystander',
      name: 'Everyday Bystander Action',
      description: 'Safe intervention in public spaces, transit, community gatherings, and markets.',
      orderIndex: 1,
    },
    {
      spaceId: spaces.allies.id,
      slug: 'workplace-solidarity',
      name: 'Workplace & Professional Allyship',
      description: 'Backing up coworkers, crediting interrupted voices, and stopping office gossip.',
      orderIndex: 2,
    },
    {
      spaceId: spaces.allies.id,
      slug: 'active-listening',
      name: 'Empathetic Listening',
      description: 'How to support friends, partners, and family without dismissive clichés.',
      orderIndex: 3,
    },
    {
      spaceId: spaces.allies.id,
      slug: 'online-spaces',
      name: 'Online & Group Chats',
      description: 'De-escalating WhatsApp group drama, toxic comment sections, and cyberbullying.',
      orderIndex: 4,
    },

    // Learning Categories
    {
      spaceId: spaces.learning.id,
      slug: 'why-brains-judge',
      name: 'Why We Judge Fast',
      description: 'Understanding mental shortcuts, prejudice, and how to pause before assuming.',
      orderIndex: 1,
    },
    {
      spaceId: spaces.learning.id,
      slug: 'power-of-words',
      name: 'The Power of Labels',
      description: 'How nicknames, family labels, and social stereotypes shape self-esteem.',
      orderIndex: 2,
    },
    {
      spaceId: spaces.learning.id,
      slug: 'walking-in-shoes',
      name: 'Walking in Different Shoes',
      description: 'Stories and perspectives from people living with hidden challenges.',
      orderIndex: 3,
    },
    {
      spaceId: spaces.learning.id,
      slug: 'breaking-assumptions',
      name: 'Breaking Social Assumptions',
      description: 'Overcoming classism, regional stereotypes, and generational prejudices.',
      orderIndex: 4,
    },
  ];

  const categories = {};
  for (const c of categoriesData) {
    const key = `${c.spaceId}_${c.slug}`;
    categories[key] = await prisma.category.upsert({
      where: {
        spaceId_slug: { spaceId: c.spaceId, slug: c.slug },
      },
      update: c,
      create: c,
    });
  }

  // 3. Tags
  const tagsData = [
    { name: 'Relationships', slug: 'relationships' },
    { name: 'Workplace', slug: 'workplace' },
    { name: 'Family Life', slug: 'family-life' },
    { name: 'Boundaries', slug: 'boundaries' },
    { name: 'Bystander Action', slug: 'bystander-action' },
    { name: 'Mental Peace', slug: 'mental-peace' },
    { name: 'Empathy', slug: 'empathy' },
    { name: 'Self Worth', slug: 'self-worth' },
    { name: 'Nigeria Focus', slug: 'nigeria-focus' },
    { name: 'Online Safety', slug: 'online-safety' },
  ];

  const tags = {};
  for (const t of tagsData) {
    tags[t.slug] = await prisma.tag.upsert({
      where: { slug: t.slug },
      update: t,
      create: t,
    });
  }

  // 4. Inclusive, Error-Free Articles
  const articlesData = [
    // Support Article 1: Adult Friend Groups & Social Exclusion
    {
      spaceId: spaces.support.id,
      categoryId: categories[`${spaces.support.id}_friendship-community`].id,
      slug: 'what-to-do-when-left-out-of-friend-circles',
      title: 'What to Do When You Feel Excluded From Friend Circles or Social Groups',
      summary:
        'Gentle, practical steps for handling the hurt when friends make weekend plans without you, without questioning your self-worth.',
      contentType: 'PRACTICAL_GUIDE',
      readTimeMinutes: 4,
      isFeatured: true,
      isPublished: true,
      content: `## The Quiet Sting of Being Left Out

Few experiences sting as deeply as seeing friends hang out without you or discovering plans were made in a separate group chat. Your chest tightens, your thoughts race, and you wonder whether you did something wrong or why people do not seem to appreciate you.

Being excluded happens across every stage of adulthood. It happens in church communities, neighborhood circles, friend groups, and professional networks. Most of the time, exclusion reveals how thoughtless or unorganized group dynamics can be, rather than anything lacking in your character.

---

### Step 1: Pause Before Reacting

When you first discover you have been left out, your nervous system will be in fight-or-flight mode.

- Avoid posting passive-aggressive status updates or quotes. They rarely bring the validation you need and usually widen the emotional gap.
- Avoid confronting the group in a flurry of heated messages. Give yourself at least a few hours to calm down first.
- Remind yourself of your worth. A circle of people failing to make space for you does not make you unlovable or unworthy of deep connection.

---

### Step 2: Separate Fact from Overthinking

Our minds tend to invent painful narratives to explain why we were overlooked:

- Imagination tells you: Everyone secretly dislikes me and talks behind my back.
- Reality is often simpler: People are frequently self-absorbed, careless, or caught up in their own routines. Often, one person planned the outing and assumed someone else invited you.

---

### Step 3: Choose Your Response

Depending on how much you value the specific relationship, consider these three healthy options:

1. The Casual Check-In (for close friends)
You can say: "Hey, saw the photos from yesterday! Looked like a wonderful evening. Next time you all are meeting up, please let me know, I would love to join!"
This approach is friendly, shows you noticed, and leaves the door open without creating awkward guilt.

2. The Honest One-on-One Conversation (for your closest friend)
You can say: "When I saw that everyone gathered without me, it honestly hurt my feelings a bit. I value our friendship and just wanted to check in to make sure we are good."

3. The Graceful Step Back (if exclusion is a constant pattern)
If a group consistently treats you like an afterthought, stop running after them. Redirect your energy toward individuals who show up with consistency, reciprocity, and genuine warmth.

---

### Key Takeaway
You deserve relationships where you never have to beg for a seat at the table. Treat this painful moment as an invitation to invest in people who truly celebrate your presence.`,
      tags: ['relationships', 'self-worth', 'mental-peace'],
    },

    // Support Article 2: Family & Cultural Expectations
    {
      spaceId: spaces.support.id,
      categoryId: categories[`${spaces.support.id}_family-expectations`].id,
      slug: 'setting-healthy-boundaries-with-family-expectations',
      title: 'Setting Healthy Boundaries with Family Expectations and Relatives',
      summary:
        'Clear scripts to protect your peace, career choices, and emotional well-being when facing intense family pressure.',
      contentType: 'ARTICLE',
      readTimeMinutes: 5,
      isFeatured: true,
      isPublished: true,
      content: `## When Family Pressure Becomes Overwhelming

Family should ideally be our safest refuge, but for many young adults, family gatherings are a source of deep anxiety. Constant comparisons with siblings or cousins, unsolicited comments about your marital status, pressure to fund every relative's requests, or judgment regarding your career path can leave you feeling drained and misunderstood.

In our culture, family loyalty is deeply valued. However, healthy respect for family does not mean sacrificing your mental health or personal integrity. A boundary is not an act of hostility. It is simply the standard of respect you need in order to maintain a peaceful relationship.

---

### Three Core Mindsets for Family Boundaries

1. You do not need to attend every argument you are invited to.
When an uncle or aunt makes a provocative comment about your career or appearance, you do not have to defend your entire life story. A polite nod and a change of subject often defuses the tension faster than an hour of arguing.

2. A simple no is a complete answer.
The longer and more complicated your excuse, the more room you give others to debate and dismantle it. Keeping your responses short, courteous, and firm protects your position.

3. Discomfort is part of growth.
Setting a boundary with family will feel uncomfortable at first, especially if everyone is used to you agreeing unconditionally. The short-term awkwardness is well worth the long-term emotional freedom.

---

### Practical Scripts for Common Family Dilemmas

- When relatives compare you to cousins or peers:
"Everyone has their own journey and timing. I am focused on my current goals and making steady progress."

- When asked for financial support you cannot afford:
"I would love to help if I could, but my budget is fully committed right now. I hope things work out smoothly for you."

- When relatives criticize your personal life or choices:
"Thank you for sharing your thoughts. I am happy with the path I am on and will be sure to ask for advice if I need it."

---

### Key Takeaway
Honoring your family should never require dishonoring yourself. Boundaries allow you to stay in relationship with loved ones without losing your peace of mind.`,
      tags: ['family-life', 'boundaries', 'self-worth'],
    },

    // Support Article 3: Workplace Politics & Office Gossip
    {
      spaceId: spaces.support.id,
      categoryId: categories[`${spaces.support.id}_workplace-career`].id,
      slug: 'handling-workplace-gossip-and-feeling-isolated',
      title: 'Handling Workplace Gossip and Feeling Isolated at Work',
      summary:
        'How to rise above office politics, protect your reputation, and stay confident when coworkers form exclusive cliques.',
      contentType: 'ARTICLE',
      readTimeMinutes: 5,
      isFeatured: false,
      isPublished: true,
      content: `## Navigating the Politics of the Modern Workplace

Starting a new job or working within a tight-knit corporate team can be intimidating. When colleagues form tight cliques, whisper about people in lunchrooms, or take credit for your contributions in meetings, work quickly transforms from a place of professional growth into an emotional battlefield.

Remember this foundational rule: You are at work to build your skills, earn your living, and create value. You do not need the approval of every colleague to build an exceptional career.

---

### How to Navigate Office Cliques

- Keep conversations professional and warm. You do not need to join in gossiping about other team members to be liked. In fact, coworkers respect people who consistently refuse to participate in office drama.
- Document your work clearly. If someone has a habit of taking credit for your ideas, summarize project discussions and deliverable milestones in written emails: "Following our discussion earlier, here are the action points I will be completing."
- Find allies outside your immediate department. Connect with peers across different teams, mentors, or professional communities outside your company. Having a broader professional network keeps daily office tension in healthy perspective.

---

### What to Do If Gossip Targets You

If you hear that coworkers are spreading rumors about your competence or character:

1. Stay calm and assess the severity. Does this rumor threaten your job security, salary, or safety? If it is simply petty chatter, continuing to produce excellent work and maintaining professional composure is usually the fastest way to make the rumor look foolish.
2. Address the issue directly with the source if safe. A private conversation works wonders: "Hey, I heard a comment that was attributed to you regarding my project. I wanted to speak with you directly to make sure we are aligned."
3. Escalate to HR or leadership if it involves harassment, discrimination, or defamation. Keep documented dates, times, and witness notes.

---

### Key Takeaway
Your competence and character will outlast any temporary office rumor. Protect your emotional energy and keep your eyes firmly fixed on your long-term career vision.`,
      tags: ['workplace', 'boundaries', 'mental-peace'],
    },

    // Allies Article 1: Bystander Action Across Life Situations
    {
      spaceId: spaces.allies.id,
      categoryId: categories[`${spaces.allies.id}_everyday-bystander`].id,
      slug: 'the-4-ds-of-safe-bystander-intervention',
      title: 'The 4 Ds of Bystander Intervention: Safe Ways to Stand Up for Others Anywhere',
      summary:
        'Practical, non-violent strategies to protect someone from harassment or bullying on public transit, in the street, or at social events.',
      contentType: 'PRACTICAL_GUIDE',
      readTimeMinutes: 5,
      isFeatured: true,
      isPublished: true,
      content: `## The Bystander Effect in Everyday Life

Imagine this situation: You are standing in a crowded bus terminal, shopping market, or family gathering. Someone nearby begins loudly mocking or intimidating a quiet individual. Everyone in the vicinity looks uncomfortable, yet nobody steps forward.

Why does this happen? Psychologists refer to this as the Bystander Effect: when multiple people are present, each person assumes someone else will intervene. 

Standing up for others does not require aggressive confrontation or putting yourself in physical danger. Safe intervention relies on four proven, non-violent tactics known as the 4 Ds.

---

### 1. Direct (Speak Up Calmly in the Moment)

If the situation feels safe, speak a clear, calm sentence that halts the harassment without turning it into a shouting match:
- "Excuse me, that comment is uncalled for. Please leave them alone."
- "Let us keep things respectful here."
- "That joke is crossing the line."

Maintaining a calm, composed tone deprives the aggressor of the emotional spectacle they are seeking.

---

### 2. Distract (Interrupt the Momentum)

This is one of the most powerful and safest bystander moves because it redirects the entire focus of the room without any direct confrontation:
- Walk up to the person being targeted and initiate an unrelated conversation: "Excuse me, do you know what time the next bus arrives?" or "Hey, were we not supposed to meet up earlier?"
- "Accidentally" drop your keys or water bottle between them to break the hostile momentum.
- Ask for directions or ask the person to walk with you to another section of the room.

---

### 3. Delegate (Bring in Trusted Backup)

When a situation appears physically risky or escalating rapidly, do not attempt to manage it alone:
- Alert someone with formal authority: security personnel, transit staff, venue managers, or community leaders.
- Rally nearby bystanders: "Hey, that person is being threatened. Let us walk over together and check on them."

---

### 4. Delay (Check in After the Event)

Sometimes you freeze in the moment or the incident concludes before you can respond. You can still make an enormous difference immediately afterward:
- Approach the person privately: "I saw what just happened. That was completely wrong and unfair. Are you okay?"
- Offer concrete support: "Would you like me to sit with you, or can I help you reach out to someone?"
- Validating what occurred removes the isolation victims feel when everyone around them pretends nothing happened.

---

### Key Takeaway
Over half of bullying incidents stop within ten seconds when a bystander intervenes calmly. Your presence and willingness to pay attention can change someone's entire day.`,
      tags: ['bystander-action', 'empathy', 'nigeria-focus'],
    },

    // Allies Article 2: Workplace Allyship
    {
      spaceId: spaces.allies.id,
      categoryId: categories[`${spaces.allies.id}_workplace-solidarity`].id,
      slug: 'workplace-allyship-backing-up-coworkers',
      title: 'Workplace Allyship: How to Back Up Coworkers Who Are Spoken Over or Excluded',
      summary:
        'Everyday techniques to amplify quiet team members, stop credit-stealing, and foster real respect in professional settings.',
      contentType: 'ARTICLE',
      readTimeMinutes: 4,
      isFeatured: true,
      isPublished: true,
      content: `## Why Professional Solidarity Matters

In many office cultures, the loudest voices dominate the room, while quiet, thoughtful, or junior team members are consistently spoken over, ignored, or have their ideas repeated by others without attribution.

Being an active ally at work is not about grand speeches. It is about using your credibility and voice to ensure fairness in daily professional interactions.

---

### Three Everyday Moves for Workplace Allies

1. Amplifying Interrupted Voices
When a colleague is cut off in a meeting, step in gently:
"Hold on, please let Amaka finish her thought. I really want to hear the rest of her proposal."
This simple statement returns the floor to the speaker without creating unnecessary hostility.

2. Giving Credit Where It Belongs
If a colleague's idea is restated by someone else and praised by the team, give credit where it originated:
"Yes, that aligns with the exact point Tunde raised earlier in our project brief. Tunde, could you share the numbers behind that?"

3. Inviting Excluded Colleagues into Conversations
When new or quiet colleagues are sitting alone or hovering outside conversation groups:
"Hey Fatima, we are discussing the new campaign strategy. Come join us, we would love your input."

---

### The Contrast: Helpful Moves vs. Dismissive Comments

| Avoid Saying | Why It Is Harmful | Say This Instead |
| :--- | :--- | :--- |
| "You need to speak louder if you want people to hear you." | Blames the victim for others speaking over them | "I noticed you were interrupted earlier. Please share your thought now." |
| "Do not take office politics so personally." | Invalidates unfair workplace treatment | "That was unfair in the meeting. I am happy to back you up in the email thread." |
| "They are just like that, just get used to it." | Normalizes toxic professional behavior | "Let us work together to make sure your contribution is clearly recognized." |

---

### Key Takeaway
When you use your influence to build an inclusive workspace, everyone does better work and feels valued. Great leaders are defined by how they elevate the people around them.`,
      tags: ['workplace', 'bystander-action', 'empathy'],
    },

    // Allies Article 3: Active Listening & Emotional Support
    {
      spaceId: spaces.allies.id,
      categoryId: categories[`${spaces.allies.id}_active-listening`].id,
      slug: 'what-to-say-when-someone-you-love-is-hurting',
      title: 'What to Say When Someone You Love Is Hurting (And What to Avoid)',
      summary:
        'How to show up for friends, partners, or siblings in crisis without offering toxic positivity or dismissive clichés.',
      contentType: 'ARTICLE',
      readTimeMinutes: 5,
      isFeatured: false,
      isPublished: true,
      content: `## When We Try Too Hard to Fix People

When someone we care about comes to us in tears or confides that they are feeling overwhelmed, our instinctive reaction is often to fix the problem immediately. We want to take away their pain, so we say things like:
- "Everything happens for a reason!"
- "Do not cry, at least you still have your health!"
- "Just stay positive and pray about it, it will pass!"

Although spoken with loving intentions, these phrases are textbook examples of toxic positivity. To the person in pain, they feel like an emotional brush-off: "Your sadness makes me uncomfortable, please stop talking about it."

---

### Empathy vs. Dismissiveness

Real support is not about having all the answers. It is about having the courage to sit with someone in their sadness without rushing them to feel better.

- Instead of: "You are overthinking it."
  Say: "That sounds genuinely heavy and stressful. Thank you for sharing it with me."

- Instead of: "I know exactly how you feel, let me tell you about my problem..."
  Say: "I am listening. Take all the time you need to talk through it."

- Instead of: "Look on the bright side!"
  Say: "I am right here with you. You do not have to put on a brave face around me."

---

### The Golden Question: Vent or Solve?

Before you offer any advice, ask your friend this simple, transformative question:
"Do you want me to help you brainstorm solutions, or do you just need me to listen while you vent?"

Most of the time, people already know what steps they need to take. What they need most in the moment is to feel heard, understood, and emotionally safe.

---

### Key Takeaway
You do not have to solve someone's life to be an incredible friend. Your patient, listening presence is the greatest gift you can offer.`,
      tags: ['empathy', 'relationships', 'mental-peace'],
    },

    // Learning Article 1: Cognitive Biases & Quick Judgments
    {
      spaceId: spaces.learning.id,
      categoryId: categories[`${spaces.learning.id}_why-brains-judge`].id,
      slug: 'why-our-brains-judge-people-before-knowing-them',
      title: 'Why Our Brains Judge People Before Knowing Them (And How to Stop)',
      summary:
        'The psychology behind snap judgments based on accents, dress, or social status, and how to build honest curiosity.',
      contentType: 'ARTICLE',
      readTimeMinutes: 5,
      isFeatured: true,
      isPublished: true,
      content: `## The Seven-Second Phenomenon

Within the first seven seconds of meeting someone new, your brain has already formed dozens of snap judgments about their trustworthiness, social class, competence, and character.

Why does our brain do this? Is it because we are naturally unkind? Not at all. It is because the human brain is a cognitive optimizer: it constantly looks for shortcuts to preserve mental energy.

To save effort, our brains rely on heuristics. We take someone's dress, accent, neighborhood, tribe, or posture, cross-reference it with media representations or rumors we heard growing up, and affix a label to them before they have even finished speaking.

---

### The Fundamental Attribution Error

Psychologists have long identified a widespread cognitive trap known as the Fundamental Attribution Error:
- When I make a mistake or show up late, I attribute it to external circumstances: "The traffic was terrible, and my car broke down."
- When someone else makes a mistake, I attribute it to their character: "They are lazy, undisciplined, and disrespectful."

When we view people through social labels, we treat every flaw as proof of who they are, while granting ourselves and our close circle the benefit of the doubt.

---

### Three Habits to Build Real Curiosity

1. Acknowledge the first thought, choose the second.
You cannot always prevent the initial thought that pops into your mind; that is social conditioning. However, you have complete control over your second thought and your subsequent actions.

2. Replace judgment with one genuine question.
Instead of deciding who someone is based on their appearance, ask yourself: "What might their life experience look like? What challenges might they be navigating today?"

3. Expand your real-world circles.
The most effective antidote to prejudice is proximity. Spend time having honest conversations with people from different economic classes, regions, and walks of life. Beneath the surface, human desires for dignity, connection, and respect are universal.

---

### Key Takeaway
Judging someone does not define who they are; it defines our own limitations. Choosing curiosity over snap judgment is a hallmark of genuine wisdom.`,
      tags: ['empathy', 'self-worth', 'relationships'],
    },

    // Learning Article 2: The Weight of Social & Family Labels
    {
      spaceId: spaces.learning.id,
      categoryId: categories[`${spaces.learning.id}_power-of-words`].id,
      slug: 'the-weight-of-a-nickname',
      title: 'The Heavy Cost of Labels: How Family and Social Nicknames Box Us In',
      summary:
        'How casual nicknames like "the lazy one", "too soft", or "arrogant" quietly damage self-esteem and dictate life choices.',
      contentType: 'ARTICLE',
      readTimeMinutes: 4,
      isFeatured: true,
      isPublished: true,
      content: `## When Words Become Cages

In families, friend circles, and communities, labels are often assigned under the guise of casual banter:
- "She is the stubborn one in the house."
- "He is too quiet and soft, he cannot handle real pressure."
- "They come from money, they do not understand real life."

The person being labeled often smiles or laughs along in public to avoid conflict. Yet over time, that single label begins to define how others treat them and, worse, how they view themselves.

---

### How Labels Become Self-Fulfilling Prophecies

Psychological studies demonstrate that when people are repeatedly assigned a specific label, they begin to internalize that limitation:
- Someone labeled "difficult" stops offering constructive ideas because they assume everyone will dismiss them.
- Someone labeled "lazy" gives up trying because their efforts are never acknowledged.
- Someone labeled "unattractive" or "awkward" accepts poor treatment in romantic relationships because they believe they have no other options.

A single thoughtless label repeated over years can quietly shape career decisions, friendships, and mental well-being.

---

### How to Break Free From Restrictive Labels

- Refuse to define yourself by what other people called you. Your past does not have to be your identity.
- Speak up gently when friends or relatives use hurtful labels: "I know you mean no harm, but I do not like that nickname. Please call me by my name."
- Stop labeling others. When you catch yourself calling someone "weird" or "arrogant", pause and ask what is really happening beneath the surface.

---

### Key Takeaway
Words carry immense weight. Make a conscious choice to use words that expand people's possibilities rather than boxing them into narrow stereotypes.`,
      tags: ['self-worth', 'boundaries', 'empathy'],
    },

    // Learning Article 3: Seeing Past Social Status & Background
    {
      spaceId: spaces.learning.id,
      categoryId: categories[`${spaces.learning.id}_breaking-assumptions`].id,
      slug: 'seeing-past-social-status-and-background',
      title: 'Seeing Past Social Status: How to Break Down Everyday Prejudices',
      summary:
        'Why treating every person with equal dignity—regardless of job title, wealth, or background—transforms our communities.',
      contentType: 'ARTICLE',
      readTimeMinutes: 4,
      isFeatured: false,
      isPublished: true,
      content: `## The Habit of Measuring People

In many societies, people are conditioned to scan each other for status markers: What car do you drive? What neighborhood do you live in? What school did you attend? What is your job title?

Based on those answers, people calculate how much respect, warmth, or patience to extend. Service staff, drivers, security guards, and junior employees are often treated with indifference, while high-status individuals are showered with deference.

This habit diminishes our shared humanity. Real character is revealed not by how you treat those who can do something for you, but by how you treat those who can do nothing for you.

---

### Simple Ways to Practice Everyday Equality

1. Look people in the eye and say thank you.
Whether speaking with a cashier, security officer, cleaner, or executive, offer the exact same warmth, eye contact, and courteous acknowledgment.

2. Stop making assumptions about intelligence based on accents or formal degrees.
Wisdom, competence, and insight are not exclusive to individuals with elite degrees or polished corporate accents. Many of the most resourceful people in our society built their knowledge through lived experience.

3. Reject tribal, regional, and classist generalizations.
When someone shares a sweeping generalization about a group of people, gently interrupt: "I have met wonderful people from every background. We cannot judge an entire group based on rumors."

---

### Key Takeaway
Every single person you encounter is carrying a complex story of hopes, heartbreaks, and responsibilities. Treating everyone with unearned respect is the highest expression of personal maturity.`,
      tags: ['empathy', 'self-worth', 'nigeria-focus'],
    },
  ];

  // Insert or update articles
  for (const a of articlesData) {
    const { tags: articleTags, ...articleFields } = a;
    const article = await prisma.article.upsert({
      where: { slug: a.slug },
      update: articleFields,
      create: articleFields,
    });

    if (articleTags && articleTags.length > 0) {
      for (const tSlug of articleTags) {
        const tag = tags[tSlug];
        if (tag) {
          await prisma.articleTag.upsert({
            where: {
              articleId_tagId: {
                articleId: article.id,
                tagId: tag.id,
              },
            },
            update: {},
            create: {
              articleId: article.id,
              tagId: tag.id,
            },
          });
        }
      }
    }
  }

  console.log('[Seed] Database seed completed with broad, inclusive, error-free articles!');
}

main()
  .catch((e) => {
    console.error('[Seed Error]', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
