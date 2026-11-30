(() => {
  const library = window.POCOCO_LIBRARY;
  if (!library) return;

  const familyCase = {
    category: "family",
    title: "A Calm Bedtime with an Active Toddler",
    platform: "local",
    videoSrc: "./pococo-creator-inspiration-github-pages/assets/original-toddler-bedtime.mp4",
    poster: "./pococo-creator-inspiration-github-pages/assets/original-toddler-bedtime-poster.jpg",
    direction: "Toddler bedtime • Immersive visual transition",
    overview:
      "Uses a simple promise—creating a calm, cozy bedtime with an active toddler—then lets the projection guide the child from excited exploration into a shared reading moment.",
    watch: "Full video • 00:17",
    visual:
      "Low-angle child silhouettes, full-frame ocean and galaxy projections, and a warm parent–child reading shot create a clear journey from wonder to calm.",
    learn:
      "Open with one relatable bedtime challenge, use several projection worlds to hold attention, and finish with a quiet human moment that proves the emotional benefit."
  };

  const cozyCase = {
    category: "spaces",
    title: "A Cozy Bedroom Galaxy Transformation",
    platform: "local",
    videoSrc: "./pococo-creator-inspiration-github-pages/assets/original-projection-showcase.webm",
    poster: "./pococo-creator-inspiration-github-pages/assets/original-projection-showcase-poster.jpg",
    direction: "Cozy bedroom • Day-to-night transformation",
    overview:
      "Moves from a bright, personality-filled bedroom into an immersive galaxy escape, using the projector as part of a relaxed solo evening rather than presenting it as a standalone demonstration.",
    watch: "Full video • 00:39",
    visual:
      "Strong day-to-night contrast, ceiling-wide compositions, multiple projection looks, and clean product close-ups make both the atmosphere and operation easy to understand.",
    learn:
      "Lead with a lived-in room and a relaxed personal mood, then add a few clear product actions—choose the disc, insert it, reveal the result—to keep the story both cinematic and useful."
  };

  const tiktokCozyCase = {
    category: "spaces",
    title: "A Storybook Escape Under the Stars",
    platform: "tiktok",
    videoId: "7665373482074524950",
    url: "https://www.tiktok.com/@maciastracy/video/7665373482074524950",
    direction: "Cozy night • Storybook escapism",
    overview:
      "Builds around one emotional promise—a little escape from reality—and pairs a Peter Pan–inspired projection with an intimate night-in atmosphere.",
    watch: "Full video",
    visual:
      "Projection-led color and a dark, softly styled room turn an everyday space into a cinematic storybook scene without overcrowding the frame.",
    learn:
      "Choose one projection theme that matches the caption and audio, then use restrained styling and slow pacing so the atmosphere carries the story."
  };

  const verifiedAddedCases = [
    {
      category: "family",
      title: "Screen-Free Audiobook Bedtime",
      platform: "instagram",
      shortcode: "DcMQtLKpw7T",
      url: "https://www.instagram.com/reel/DcMQtLKpw7T/",
      direction: "Kids’ bedtime • Screen-free family routine",
      overview:
        "The creator frames POCOCO as an evening alternative to screens: the family turns on the projector, gets cozy, and plays kids’ audiobooks or podcasts.",
      watch: "Full reel",
      visual:
        "The value comes from combining the ceiling projection with a quiet listening activity, so the product supports a real family wind-down instead of replacing the routine.",
      learn:
        "Pair projection with a concrete kid-friendly action—storybook audio, podcast listening, reading, or cuddling—so parents immediately understand how to use it."
    },
    {
      category: "spaces",
      title: "Twilight Movie Night Atmosphere",
      platform: "instagram",
      shortcode: "DcEEec5oCDQ",
      url: "https://www.instagram.com/reel/DcEEec5oCDQ/",
      direction: "Bookish movie night • Magical room mood",
      overview:
        "A book/movie creator links the projector to a Twilight-style evening, using the stars to make a familiar fandom night feel more magical.",
      watch: "Full reel",
      visual:
        "The strongest angle is aesthetic fit: dark, moody pop-culture styling plus galaxy projection creates a clear themed atmosphere.",
      learn:
        "Tie a projection disc to a specific movie, book, or fandom mood so the room transformation has a recognizable story."
    },
    {
      category: "family",
      title: "School Counselor Mom Bedtime Transition",
      platform: "instagram",
      shortcode: "Db_iM3cPWVq",
      url: "https://www.instagram.com/reel/Db_iM3cPWVq/",
      direction: "Kids’ bedtime • Gentle transition after a full day",
      overview:
        "A professional school counselor and mom explains that children may be in bed before their brains are ready to slow down, then shows POCOCO as part of the boys’ nightly transition.",
      watch: "Full reel",
      visual:
        "The routine has credible parenting details: screens and overhead lights off, children choose a projection disc, then the family reads, talks, or quietly looks up together.",
      learn:
        "Use parent expertise carefully: explain the transition challenge, show the child’s choice, and mention practical helpers like the timer without making medical claims."
    },
    {
      category: "product",
      title: "Small Change, Better Nights",
      platform: "instagram",
      shortcode: "DbYtWmdCMH9",
      url: "https://www.instagram.com/reel/DbYtWmdCMH9/",
      direction: "Brand product clip • Quick emotional promise",
      overview:
        "The official POCOCO account presents the reel around a simple promise: a small projector-led change can make nights feel better.",
      watch: "Full reel",
      visual:
        "Because the caption is short, the clip should be used mainly as a quick product-mood reference rather than a detailed creator story.",
      learn:
        "Keep one clear transformation message and let the visual reveal carry the proof when the caption is minimal."
    },
    {
      category: "neuro",
      title: "Nervous System Wind-Down Cues",
      platform: "instagram",
      shortcode: "DbmSoYnsTn4",
      url: "https://www.instagram.com/reel/DbmSoYnsTn4/",
      direction: "Nervous system education • Sleep hygiene routine",
      overview:
        "The creator explains wind-down through nervous-system safety cues, then places the projector inside a screen-free routine with lower lights, tidying, journaling, reading, and music.",
      watch: "Full reel",
      visual:
        "The projection works as an environmental cue: reducing harsh light and adding a softer visual focus makes the routine feel calmer and more intentional.",
      learn:
        "Educational sleep content should connect the projector to environment cues and routine design, while avoiding promises that it treats anxiety or sleep problems."
    },
    {
      category: "wellness",
      title: "IVF Stress-Relief Room Idea",
      platform: "instagram",
      shortcode: "DcQxGaJI5yl",
      url: "https://www.instagram.com/reel/DcQxGaJI5yl/",
      direction: "IVF stress context • Science-led relaxation",
      overview:
        "An IVF lab professional connects her love of stars with the stress of retrieval and transfer days, suggesting the projector as a way to make clinical-feeling spaces softer.",
      watch: "Full reel",
      visual:
        "The contrast between microscope/science context and galaxy projection gives the post a memorable professional angle beyond ordinary bedroom decor.",
      learn:
        "For health-adjacent creators, frame the product as atmosphere and comfort support only; do not imply treatment or guaranteed stress relief."
    },
    {
      category: "neuro",
      title: "School SLP Sensory Space",
      platform: "instagram",
      shortcode: "Dcha4A-TlgM",
      url: "https://www.instagram.com/reel/Dcha4A-TlgM/",
      direction: "SLP classroom support • Sensory environment",
      overview:
        "A school SLP frames communication support around regulation first, using a cozy sensory space to help students feel supported before expecting them to talk.",
      watch: "Full reel",
      visual:
        "The projection is useful as part of a sensory environment: it creates a softer shared focus without demanding immediate verbal interaction.",
      learn:
        "When creators have education or therapy credentials, anchor the idea in environment design and support, not in cure-style claims."
    },
    {
      category: "wellness",
      title: "Teacher Brain After-School Switch-Off",
      platform: "instagram",
      shortcode: "DclZXQIOkma",
      url: "https://www.instagram.com/reel/DclZXQIOkma/",
      direction: "Teacher well-being • School-to-home transition",
      overview:
        "A trauma-informed teacher describes the hard transition from school mode to home mode, then uses lower lights, less noise, a couch, TV or reading, and the galaxy projection to decompress.",
      watch: "Full reel",
      visual:
        "The room environment visibly supports the mental shift: projection changes the feel of the room after a stimulating classroom day.",
      learn:
        "Use the creator’s real professional stressor as the hook, then show one calm home sequence that proves the reset."
    },
    {
      category: "wellness",
      title: "Endometriosis Meditation Night Environment",
      platform: "instagram",
      shortcode: "Dcm107YT9TG",
      url: "https://www.instagram.com/reel/Dcm107YT9TG/",
      direction: "Meditation and chronic-pain community • Soft environment",
      overview:
        "An endometriosis meditation specialist explains why trust matters in brand collaborations, then frames the projector as a soft, soothing nighttime environment for meditation classes or before bed.",
      watch: "Full reel",
      visual:
        "The strongest asset is the creator’s trust-based explanation, supported by the chill room mood and projection atmosphere.",
      learn:
        "Let wellness creators be transparent about gifted products and keep the recommendation low-pressure, especially in sensitive health communities."
    },
    {
      category: "family",
      title: "A Son’s Room Upgrade Beyond Glow Stars",
      platform: "instagram",
      shortcode: "DcmRYVdtAIl",
      url: "https://www.instagram.com/reel/DcmRYVdtAIl/",
      direction: "Child’s room • Long-term family use",
      overview:
        "Parents position the projector as something their son can enjoy in his room for years, comparing it favorably with stick-on glow-in-the-dark stars.",
      watch: "Full reel",
      visual:
        "The message is simple and family-oriented: a child’s room gains a stronger, more flexible night-sky effect than static decor.",
      learn:
        "For family creators, compare the projector against a familiar alternative and show why the room feels more alive or lasting."
    },
    {
      category: "spaces",
      title: "Ceramic Tea and Nebula Cup Night",
      platform: "instagram",
      shortcode: "DdCHO7xMWKE",
      url: "https://www.instagram.com/reel/DdCHO7xMWKE/",
      direction: "Cozy rainy evening • Handmade decor match",
      overview:
        "A ceramics creator connects rainy evenings, tea, handmade Nebula cups, and the projector, making the galaxy effect feel tailored to her existing aesthetic.",
      watch: "Full reel",
      visual:
        "The best visual idea is matching product atmosphere with creator-made objects, so the projection and cups feel like one styled ritual.",
      learn:
        "Look for props that already echo space, stars, or color gradients, then make the projector feel like the missing layer of the scene."
    },
    {
      category: "wellness",
      title: "Wind Down With Me Galaxy Ceiling",
      platform: "instagram",
      shortcode: "DcT04xNvccJ",
      url: "https://www.instagram.com/reel/DcT04xNvccJ/",
      direction: "Night routine • Self-care wind-down",
      overview:
        "Anita Rahimi frames the clip directly as a wind-down routine: the projector turns the ceiling into a galaxy and becomes part of a self-care night.",
      watch: "Full reel",
      visual:
        "The caption makes the intended use clear—night routine, wind-down routine, self-care—so it belongs with wellness rather than children or product-only demos.",
      learn:
        "Use a direct 'wind down with me' structure: start with the evening mood, reveal the galaxy ceiling, and end with a simple link or code CTA."
    },
    {
      "category": "spaces",
      "priority": 2,
      "title": "Witchy Childhood Memory Under the Stars",
      "platform": "instagram",
      "shortcode": "DdW5EsNtcgm",
      "url": "https://www.instagram.com/reel/DdW5EsNtcgm/",
      "direction": "Themed visuals • Nostalgic stargazing",
      "overview": "A witchy, nostalgic creator uses the projector to turn a childhood stargazing feeling into a memorable themed visual.",
      "watch": "Full reel",
      "visual": "The mood is carried by the night-sky effect and a strong fantasy cue rather than a feature list.",
      "learn": "Anchor a themed projection to a clear feeling or fandom so the product becomes part of the memory."
    },
    {
      "category": "education",
      "priority": 5,
      "title": "A Sensory Calm-Down Corner for School Speech Therapy",
      "platform": "tiktok",
      "videoId": "7678496606668213517",
      "url": "https://www.tiktok.com/@sarah_slp/video/7678496606668213517",
      "direction": "School SLP • Sensory support • Communication",
      "overview": "A school SLP creates a cozy sensory space where students can regulate, connect, and communicate without immediate pressure to talk.",
      "watch": "00:36",
      "visual": "The projector becomes a shared point of attention, with space scenes now and ocean-animal scenes planned for a therapy unit.",
      "learn": "Show the environment as a support tool first, then connect it to one concrete learning or communication goal."
    },
    {
      "category": "wellness",
      "priority": 4,
      "title": "A Yin Yoga Evening Under the Stars",
      "platform": "instagram",
      "shortcode": "DdgQQw_s4_A",
      "url": "https://www.instagram.com/reel/DdgQQw_s4_A/",
      "direction": "Evening wellness • Yin yoga • Cozy ritual",
      "overview": "A yoga creator pairs cacao, journaling, card pulls, and a long yin hold with the projector to make staying in feel restorative.",
      "watch": "Full reel",
      "visual": "The galaxy ceiling changes the feeling of the studio and also carries into the creator’s daughter’s bedroom.",
      "learn": "Build the story around a complete evening ritual instead of showing the projector as an isolated product."
    },
    {
      "category": "wellness",
      "priority": 4,
      "title": "A Dreamy Nighttime Sanctuary",
      "platform": "instagram",
      "shortcode": "Ddn-otVM6VG",
      "url": "https://www.instagram.com/reel/Ddn-otVM6VG/",
      "direction": "Night routine • Meditation • Journaling",
      "overview": "A nighttime routine creator uses soft light, meditation, journaling, and the projector as a signal that the outside world is off.",
      "watch": "Full reel",
      "visual": "The room is framed as a personal sanctuary, making the projector part of a repeatable self-care cue.",
      "learn": "Give the product a role in a clear transition: work and notifications end, then the room becomes a place to return to yourself."
    },
    {
      "category": "family",
      "priority": 4,
      "title": "Choosing a Projection Before Bed",
      "platform": "instagram",
      "shortcode": "DdrHJr4u0iG",
      "url": "https://www.instagram.com/reel/DdrHJr4u0iG/",
      "direction": "Toddler bedtime • Choice and cuddling",
      "overview": "A family creator shows a short bedtime ritual built around choosing a projection, cuddling, and winding down together.",
      "watch": "Full reel",
      "visual": "The sequence is compact and emotionally legible: choice, shared attention, then calm.",
      "learn": "Use one small child-led choice to make a bedtime routine feel participatory rather than imposed."
    },
    {
      "category": "wellness",
      "priority": 3,
      "title": "A Screen-Free Evening Setup",
      "platform": "instagram",
      "shortcode": "Dd4RN4AIAxr",
      "url": "https://www.instagram.com/reel/Dd4RN4AIAxr/",
      "direction": "Screen-free evenings • Intentional atmosphere",
      "overview": "A wellness creator replaces scrolling with reading, puzzles, journaling, stretching, and a softer visual environment.",
      "watch": "Full reel",
      "visual": "The projector is presented as part of a wider screen-free setup with warm, intentional lighting.",
      "learn": "Show what replaces the phone—not only what the viewer should stop doing—and make the room itself invite slower activities."
    },
    {
      "category": "family",
      "priority": 4,
      "title": "Toddler Bedtime Protests, Softer Landing",
      "platform": "instagram",
      "shortcode": "Dd71P62OMJD",
      "url": "https://www.instagram.com/reel/Dd71P62OMJD/",
      "direction": "Toddler sleep • Consistent routine",
      "overview": "A lactation consultant and mom connects the projector with a calmer, more consistent routine during a toddler’s protest-heavy bedtime phase.",
      "watch": "Full reel",
      "visual": "The real parenting friction appears first, so the cozy routine feels useful rather than staged.",
      "learn": "Name the specific bedtime struggle, then show one repeatable element that makes the routine easier to return to."
    },
    {
      "category": "education",
      "priority": 5,
      "title": "Projector-Powered Sensory Stories",
      "platform": "instagram",
      "shortcode": "DeUu5Hckhuc",
      "url": "https://www.instagram.com/reel/DeUu5Hckhuc/",
      "direction": "Sensory classroom • SEND learning",
      "overview": "A sensory-classroom creator pairs projector tiles with sensory stories to give learners visual stimulation and a calmer way into the session.",
      "watch": "Full reel",
      "visual": "The projection is positioned as an adaptable classroom layer that can be stored, moved, and reused across topics.",
      "learn": "Explain the learning context and the sensory benefit together; that makes the visual idea useful to educators rather than merely pretty."
    },
    {
      "category": "wellness",
      "priority": 4,
      "title": "A Moon-Phase Yoga Practice",
      "platform": "instagram",
      "shortcode": "Deg8ZX0TsMr",
      "url": "https://www.instagram.com/reel/Deg8ZX0TsMr/",
      "direction": "Evening wellness • Yoga • Moon-phase reflection",
      "overview": "A yoga creator pairs a galaxy projection with a moon-phase reflection, framing movement and rest as a practice that can meet changing energy.",
      "watch": "Full reel",
      "visual": "The creator’s yoga practice sits inside a quiet projected universe, so the atmosphere supports the message without overpowering the body-led movement.",
      "learn": "Let the visual environment reinforce the emotional idea of the routine, then show both movement and rest so the wellness story feels human rather than over-promised."
    },
    {
      "category": "holiday",
      "priority": 5,
      "title": "Christmas Magic in a Toddler Bedroom",
      "platform": "instagram",
      "shortcode": "DgOUPWgBnuT",
      "url": "https://www.instagram.com/reel/DgOUPWgBnuT/",
      "direction": "Christmas bedtime • Holiday tradition",
      "overview": "Christmas projections turn a child’s bedroom into a nightly holiday tradition and a gift idea for families.",
      "watch": "Full reel",
      "visual": "The holiday scene fills the room and the child’s reaction carries the emotional payoff.",
      "learn": "For seasonal content, show the repeated family ritual—not only the holiday disc—so the gift has a reason to matter every night."
    },
    {
      "category": "holiday",
      "priority": 5,
      "title": "Santa’s Workshop Bedtime Routine",
      "platform": "instagram",
      "shortcode": "DfPyn_4Rl_i",
      "url": "https://www.instagram.com/reel/DfPyn_4Rl_i/",
      "direction": "Christmas play • Bedtime connection",
      "overview": "Parents turn the bedtime routine into a Santa’s-workshop game, ending with story time under Christmas projections.",
      "watch": "Full reel",
      "visual": "A playful multi-step routine gives the seasonal projector a narrative role instead of a decorative cameo.",
      "learn": "Turn each routine step into part of the theme, then close with a quiet shared activity that naturally lowers the energy."
    },
    {
      "category": "family",
      "priority": 4,
      "title": "Bedtime Magic With a Little One",
      "platform": "instagram",
      "shortcode": "DfkIKJbOoLJ",
      "url": "https://www.instagram.com/reel/DfkIKJbOoLJ/",
      "direction": "Family bedtime • Shared wonder",
      "overview": "A parent shows a child winding down under stars and glowing creatures, framing the projector as a shared moment of wonder.",
      "watch": "Full reel",
      "visual": "The bedroom stays intimate while the ceiling projection gives the bedtime book replacement a strong visual hook.",
      "learn": "Use the parent’s own reaction alongside the child’s to make the benefit feel shared and believable."
    },
    {
      "category": "wellness",
      "priority": 5,
      "title": "A Psychotherapist’s Nervous-System Shutdown",
      "platform": "instagram",
      "shortcode": "DfoMljZGxTh",
      "url": "https://www.instagram.com/p/DfoMljZGxTh/",
      "direction": "Adult wind-down • Nervous-system reset",
      "overview": "A psychotherapist describes the transition from holding space for others to letting her own nervous system switch off at night.",
      "watch": "Full post",
      "visual": "Soft ceiling light, slow breaths, and no-scroll language create a clear visual grammar for doing less.",
      "learn": "Translate an abstract wellness promise into a simple end-of-day sequence with one visible environmental cue."
    },
    {
      "category": "holiday",
      "priority": 4,
      "title": "Making the Dark Feel Magical",
      "platform": "instagram",
      "shortcode": "DfxYNMWx-oM",
      "url": "https://www.instagram.com/reel/DfxYNMWx-oM/",
      "direction": "Child comfort • Christmas projections",
      "overview": "A childminder uses the projector to make darkness less frightening and to build a cozy Christmas movie-night ritual.",
      "watch": "Full reel",
      "visual": "The story starts with fear of the dark and resolves through a warmer, more imaginative room.",
      "learn": "Lead with the child’s real barrier, then show how the visual environment changes the emotional meaning of bedtime."
    },
    {
      "category": "holiday",
      "priority": 4,
      "title": "Christmas Scenes That Spark Bedtime Stories",
      "platform": "instagram",
      "shortcode": "Df0KjgfOtYK",
      "url": "https://www.instagram.com/reel/Df0KjgfOtYK/",
      "direction": "Christmas gift • Imagination and storytelling",
      "overview": "A family uses Christmas and galaxy scenes every night, then listens to the children invent stories about what they see.",
      "watch": "Full reel",
      "visual": "The projection is valuable because it creates conversation and imagination, not just a pretty ceiling.",
      "learn": "Capture the child’s interpretation of the scene; that reaction proves the product can create a shared activity."
    },
    {
      "category": "holiday",
      "priority": 3,
      "title": "Festive Music, Stories and a Night Sky",
      "platform": "instagram",
      "shortcode": "Df1ppM1Neo-",
      "url": "https://www.instagram.com/reel/Df1ppM1Neo-/",
      "direction": "Family Christmas • Make-believe",
      "overview": "A family combines festive music, stories, and a starry ceiling for a gentle Christmas wind-down.",
      "watch": "Full reel",
      "visual": "The projection is used as an open-ended backdrop for make-believe rather than a hard sell.",
      "learn": "Pair the visual with audio or storytelling so the room feels like an experience the family can keep using."
    },
    {
      "category": "education",
      "priority": 4,
      "title": "Learning Through Galaxy Curiosity",
      "platform": "instagram",
      "shortcode": "Df5KozGq66U",
      "url": "https://www.instagram.com/reel/Df5KozGq66U/",
      "direction": "Curiosity-led learning • Imaginative education",
      "overview": "The creator frames projection as a starting point for curiosity, moving from galaxies to winter scenes without relying on worksheets.",
      "watch": "Full reel",
      "visual": "The ceiling becomes an invitation to look up, wonder, and explore a topic through atmosphere.",
      "learn": "Position the product as an entry point to curiosity, then connect the visual to a question, story, or learning activity."
    },
    {
      "category": "education",
      "priority": 4,
      "title": "Montessori Curiosity on a Difficult Night",
      "platform": "instagram",
      "shortcode": "DgAEr3HBv6I",
      "url": "https://www.instagram.com/reel/DgAEr3HBv6I/",
      "direction": "Montessori home • Curiosity and connection",
      "overview": "A Montessori educator uses the projector during a difficult night to create a low-effort way to connect and encourage curiosity.",
      "watch": "Full reel",
      "visual": "The child’s exploration and the parent’s limited energy are both part of the story, keeping it practical.",
      "learn": "Show how the same visual tool can support curiosity without requiring an elaborate activity or a lot of parent energy."
    },
    {
      "category": "holiday",
      "priority": 4,
      "title": "A Low-Stimulation Holiday Bedtime Tool",
      "platform": "instagram",
      "shortcode": "DgD6EhiRe_7",
      "url": "https://www.instagram.com/reel/DgD6EhiRe_7/",
      "direction": "Occupational therapy • Predictable bedtime",
      "overview": "An occupational therapist explains how holiday projections can sit inside a consistent, low-stimulation bedtime routine.",
      "watch": "Full reel",
      "visual": "The child chooses a disc, making the environment predictable while preserving a small moment of agency.",
      "learn": "Show the routine structure and the child’s choice together; that balances regulation with participation."
    },
    {
      "category": "education",
      "priority": 5,
      "title": "Speech Opportunities Without Turning on the TV",
      "platform": "instagram",
      "shortcode": "DgICFRzuVfD",
      "url": "https://www.instagram.com/reel/DgICFRzuVfD/",
      "direction": "Toddler language • Screen-free play",
      "overview": "A pediatric speech therapist uses the projector as a screen-free way to create speech and language opportunities with a 15-month-old.",
      "watch": "Full reel",
      "visual": "The projected scene becomes something the child and parent can look at, name, and talk about together.",
      "learn": "Make the educational value concrete with example language targets or prompts instead of broad developmental claims."
    },
    {
      "category": "education",
      "priority": 5,
      "title": "Galaxy Prompts for a Speech Room",
      "platform": "instagram",
      "shortcode": "DgJMZVpRpfH",
      "url": "https://www.instagram.com/reel/DgJMZVpRpfH/",
      "direction": "School SLP • Language and sensory breaks",
      "overview": "A speech-language pathologist uses the projector for eliciting language, sensory breaks, story time, and conversation in a speech room.",
      "watch": "Full reel",
      "visual": "The room itself becomes the hook, so therapy use is immediately visible even before a specific activity is explained.",
      "learn": "Show several possible therapy functions, but keep each one tied to what a student can see, choose, describe, or narrate."
    },
    {
      "category": "education",
      "priority": 5,
      "title": "Speech and Language Games Under the Stars",
      "platform": "instagram",
      "shortcode": "DgLEWPjpRhY",
      "url": "https://www.instagram.com/reel/DgLEWPjpRhY/",
      "direction": "Pediatric speech therapy • Family connection",
      "overview": "A pediatric speech therapist shows how the projector can support connection, making choices, asking questions, and describing what children see.",
      "watch": "Full reel",
      "visual": "The family-wide gift angle is strengthened by clear examples of language interaction.",
      "learn": "Turn product use into a sequence of prompts—choose, ask, answer, describe—so the learning value is easy to copy."
    },
    {
      "category": "holiday",
      "priority": 5,
      "title": "SLP-Approved Screen-Free Holiday Wind-Down",
      "platform": "instagram",
      "shortcode": "DgKu0KCBtKs",
      "url": "https://www.instagram.com/reel/DgKu0KCBtKs/",
      "direction": "Holiday family routine • Books and music",
      "overview": "An SLP combines holiday music, books, and child-led scene selection into a screen-free family wind-down.",
      "watch": "Full reel",
      "visual": "The holiday set is shown as a shared activity that can travel into a family Christmas gathering.",
      "learn": "Give seasonal content a repeatable script: choose the scene, add music or a book, then let the family settle together."
    },
    {
      "category": "holiday",
      "priority": 5,
      "title": "Low-Lift Christmas Traditions at Bedtime",
      "platform": "instagram",
      "shortcode": "DgF-POYRb1w",
      "url": "https://www.instagram.com/reel/DgF-POYRb1w/",
      "direction": "Christmas traditions • Three-kid family",
      "overview": "A parent uses Christmas discs as a simple tradition that creates excitement for three children without adding a complicated routine.",
      "watch": "Full reel",
      "visual": "Pajamas, Santa projections, and the planned return to galaxy discs after Christmas make the seasonal use case feel durable.",
      "learn": "Show how seasonal accessories can be stored and reused so the purchase feels like a tradition, not a one-week novelty."
    },
    {
      "category": "education",
      "priority": 5,
      "title": "Homeschooling Under the Stars",
      "platform": "instagram",
      "shortcode": "DecsY7gBH2P",
      "url": "https://www.instagram.com/reels/DecsY7gBH2P/",
      "direction": "Homeschool • Sensory-friendly family learning",
      "overview": "A homeschooling and special-needs parent uses galaxy and Christmas scenes across learning, bath time, and bedtime.",
      "watch": "Full reel",
      "visual": "Several parts of the day share one visual tool, making the projector feel integrated into home life.",
      "learn": "For education-oriented family content, show multiple moments of use while keeping the emotional benefit—less friction, more calm—clear."
    },
    {
      "category": "education",
      "priority": 5,
      "title": "A Calmer Reception Classroom",
      "platform": "instagram",
      "shortcode": "DewynHOIeNq",
      "url": "https://www.instagram.com/reel/DewynHOIeNq/",
      "direction": "Early years • Child-led sensory environment",
      "overview": "An early-years teacher uses the projector to create small moments of calm in a busy Reception classroom.",
      "watch": "Full reel",
      "visual": "The projections can move across classroom areas and objects without requiring a full room transformation.",
      "learn": "Show how a flexible sensory environment supports child-led learning while remaining practical for a real classroom."
    },
    {
      "category": "holiday",
      "priority": 5,
      "title": "A Festive Toddler Bedtime Routine",
      "platform": "instagram",
      "shortcode": "DfBKRbDgucJ",
      "url": "https://www.instagram.com/reel/DfBKRbDgucJ/",
      "direction": "Toddler bedtime • Christmas gift idea",
      "overview": "A baby and toddler sleep coach lays out a bath, pajamas, cuddles, story, and a few quiet minutes under a Christmas projection.",
      "watch": "Full reel",
      "visual": "The routine is clearly sequenced, making the product’s role easy to understand at a glance.",
      "learn": "Use a simple bedtime checklist and let the projection mark the transition into the quiet final minutes."
    },
    {
      "category": "education",
      "priority": 4,
      "title": "A Therapy-Informed Sensory Pause",
      "platform": "instagram",
      "shortcode": "DewxsJZBipS",
      "url": "https://www.instagram.com/reel/DewxsJZBipS/",
      "direction": "Sensory support • Nervous-system slowing",
      "overview": "A therapy service positions the projector as a small sensory pause for children who need help slowing their nervous systems.",
      "watch": "Full reel",
      "visual": "The product is kept inside a calm, minimal therapy context rather than treated as a loud entertainment device.",
      "learn": "Use restrained pacing and a simple sensory goal when speaking to families about regulation."
    },

    {
      "category": "holiday",
      "priority": 5,
      "title": "Christmas Magic for a Child-Sized World",
      "platform": "instagram",
      "shortcode": "Dew_xMtI_ny",
      "url": "https://www.instagram.com/reel/Dew_xMtI_ny/",
      "direction": "Christmas family ritual • Montessori-inspired imagination",
      "overview": "An Italian Montessori and sleep consultant shows how Christmas projections turn an ordinary evening into a child-sized world of stories, imagination, and family ritual.",
      "watch": "Full reel",
      "visual": "Santa, a vintage toy shop, the Christmas tree plaza, and decorations turn the room into a complete seasonal story world.",
      "learn": "Use several related holiday scenes as a narrative environment, then connect the visual to a simple shared family ritual."
    },
    {
      category: "spaces",
      priority: 6,
      title: "A Cosmic Reading Night",
      platform: "local",
      videoSrc: "./pococo-creator-inspiration-github-pages/assets/cozy-evening-galaxy.mp4",
      poster: "./pococo-creator-inspiration-github-pages/assets/cozy-evening-galaxy-poster.jpg",
      direction: "Cozy evening • Music-led room atmosphere",
      overview:
        "A cinematic evening routine pairs quiet reading with a galaxy projection, making a simple room feel like an immersive night-in.",
      watch: "Full video • 00:13",
      visual:
        "Strong beat-synced cuts move from reading under a star field to a Saturn-like ring and nebula projection, while warm decor keeps the room personal.",
      learn:
        "Match each projection change to the music beat, then hold on one quiet human action so the product feels like part of a lived-in ritual."
    },
    {
      category: "neuro",
      priority: 5,
      title: "Softer Sensory Environments Beyond Bedtime",
      platform: "instagram",
      shortcode: "Dfk-JTZzXSH",
      url: "https://www.instagram.com/reel/Dfk-JTZzXSH/",
      direction: "Sensory needs • Everyday soft environments",
      overview:
        "Sonny J challenges the idea that dim light, quiet spaces, comfortable temperatures, gentle sounds, and sensory-soothing surroundings are only for sleep, showing POCOCO as part of an everyday comfort setup.",
      watch: "Full reel",
      visual:
        "The reel reframes the projector as an everyday environmental tool: a real room becomes softer and more comfortable without relying on a big light or a bedtime-only routine.",
      learn:
        "Position softer environments as everyday support rather than a luxury, then show one concrete room transformation without making treatment claims."
    },
  ];

  const firstFamily = library.cases.findIndex((item) => item.category === "family");
  library.cases.splice(firstFamily < 0 ? 0 : firstFamily, 0, familyCase);

  const firstCozy = library.cases.findIndex((item) => item.category === "spaces");
  library.cases.splice(firstCozy < 0 ? library.cases.length : firstCozy, 0, cozyCase);
  library.cases.splice(
    firstCozy < 0 ? library.cases.length : firstCozy + 1,
    0,
    tiktokCozyCase
  );

  const existingKeys = new Set(
    library.cases.map((item) => item.shortcode || item.videoId || item.videoSrc || item.url)
  );

  verifiedAddedCases.forEach((item) => {
    const key = item.shortcode || item.videoId || item.videoSrc || item.url;
    if (!existingKeys.has(key)) {
      library.cases.push(item);
      existingKeys.add(key);
    }
  });
})();
