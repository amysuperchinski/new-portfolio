// Copy for the dedicated About page (/about/). Each future section gets its own export here.

export const aboutMeta = {
  title: 'About Amy — Amanda Superchinski', // exact page title
  description:
    'Get to know Amanda Superchinski, a Brazilian Senior Product Designer with a passion for accessible digital experiences, technology, art and photography.',
};

export const aboutIntro = {
  // Rendered as: So, who’s [signature]? — the word "Amy" stays for screen readers
  lead: 'My name is Amanda Superchinski, but most people call me Amy.',
  body: [
    'I’m a Brazilian Product Designer, an occasional abstract painter, a frequent concertgoer and a full-time cat person.',
    'I’ve always been fascinated by psychology and human behaviour. I love understanding why people think, feel and act the way they do, and how even the smallest details can influence the way we experience the world around us.',
    'Somewhere along the way, that curiosity found a natural home in design, and occasionally takes me down some very interesting rabbit holes.',
  ],
  emphasis: ['Brazilian Product Designer', 'psychology and human behaviour'], // gently emphasised
  photo: {
    src: '/images/about/amy-camera-bw.webp', // 1221 × 1450, black and white
    srcSmall: '/images/about/amy-camera-bw-800.webp', // 800 × 950
    width: 1221,
    height: 1450,
    alt: 'Amy taking a self-portrait with a camera held to one eye.',
    caption: 'Behind the camera',
  },
};

// ---------- How I got here ----------
// Phrases listed in `emphasis` are set in a slightly stronger weight wherever they appear.
export const aboutJourney = {
  title: 'How I got here.',
  body: [
    'My interest in psychology and human behaviour naturally overlapped with my studies in Digital Design. At university, I found myself particularly drawn to usability, user experience and human-computer interaction.',
    'I was fascinated by how people develop expectations, make decisions and interact with technology. Why do some experiences feel almost instinctive while others leave us feeling confused or frustrated?',
    'My early professional opportunities took me down a more visual path, where I developed an eye for typography, composition and the finer details of an interface.',
    'Product design became the place where these interests came together. It allows me to explore human behaviour, solve complex problems and indulge my love for visual design, all while creating experiences that make people’s lives a little easier.',
  ],
  emphasis: ['usability, user experience and human-computer interaction', 'visual path', 'Product design'],
};

// ---------- Questions I keep coming back to ----------
// `link` turns the first occurrence of `link.text` in the answer into a link.
export const aboutQuestions = {
  title: 'Questions I keep coming back to.',
  items: [
    {
      question: 'Who might I be leaving out?',
      answer: 'It’s easy to design around our own experiences and assumptions. I try to consider the different abilities, circumstances and ways people interact with technology, and how even a small design decision might unintentionally create a barrier for someone else.',
    },
    {
      question: 'How does this experience make people feel?',
      answer: 'I pay attention to the moments where someone might hesitate, feel overwhelmed or wonder what to do next. I want the journey to feel natural and predictable, giving people the confidence to move forward and recover when something goes wrong.',
    },
    {
      question: 'Can it be beautiful, too?',
      answer: 'I have a soft spot for beautifully crafted interfaces. I believe usability and aesthetics belong together, and I genuinely enjoy refining the little details that make an experience easier to understand and more enjoyable to use.',
    },
  ] as { question: string; answer: string; link?: { text: string; href: string } }[],
};

// ---------- Life beyond the screen ----------
// The photos live in src/data/gallery.ts. Until it has photos, this text is shown instead.
export const aboutLife = {
  title: 'Life beyond the screen.',
  fallback: [
    'When I paint, I get to work without an undo button. When I’m at a gig, I’m usually trying to decide whether to take one more photo or put the camera away.',
    'I’ve also had the chance to call London home twice. These days, my most frequent subject is a very fluffy black cat.',
  ],
};

// ---------- Where I studied / Currently exploring ----------
export const aboutEducation = {
  title: 'Where I studied.',
  schools: [
    { institution: 'PUCRS', courses: ['Postgraduate Degree in User Experience Design'] },
    { institution: 'PUCPR', courses: ['Bachelor of Digital Design in Industrial Design'] },
    { institution: 'University of the Arts London', courses: ['Experience Design', 'English Plus Design & Arts'] },
  ],
  cvLabel: 'View my CV',
};
export const aboutExploring = {
  title: 'Currently exploring.',
  body: [
    'I’ve been exploring how AI can become part of the design process, experimenting with creative coding and finding new ways to bring design and development closer together.',
    'I’m also interested in how we can make accessibility a more natural part of everyday product decisions.',
  ],
};

// ---------- Thanks for stopping by ----------
export const aboutClosing = {
  title: 'Thanks for stopping by.',
  text: 'Have a design problem you’d like to talk through, or a band you think I should hear? I’d love to hear from you.',
  workLabel: 'Explore my work',
  workHref: '/#work',
};
