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
    'I’ve always been curious about how things work, how people think and how the smallest details can change the way we experience something.',
    'That curiosity has shaped my approach to design since university, taking me through different disciplines and occasionally down some very interesting rabbit holes.',
  ],
  emphasis: 'Brazilian Product Designer', // gently emphasised, once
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
    'Even back at university, I was particularly drawn to usability, user experience and human-computer interaction. I was fascinated by how people understood technology and why some experiences felt so effortless while others were incredibly frustrating.',
    'My first professional opportunities took me down a more visual path. I spent those years developing an eye for typography, composition and the small details that make an interface feel carefully crafted.',
    'Product design eventually became the place where all those interests came together. It gave me room to explore human behaviour, solve complex problems and still get a little obsessive about the details.',
    'Today, I particularly enjoy working on products where understanding the underlying complexity is just as important as designing what people see on the screen.',
  ],
  emphasis: ['usability, user experience and human-computer interaction', 'more visual path', 'Product design'],
};

// ---------- Questions I keep coming back to ----------
// `link` turns the first occurrence of `link.text` in the answer into a link.
export const aboutQuestions = {
  title: 'Questions I keep coming back to.',
  items: [
    {
      question: 'Where will someone actually use this?',
      answer: 'At Descomplica, students told us they studied on the bus, at lunch and even at the gym. It made sense to let them listen to a lesson or save it for later.',
      link: { text: 'Descomplica', href: '/work/descomplica-mobile/' },
    },
    {
      question: 'Can I finish this with a keyboard?',
      answer: 'I follow the focus through the whole task, including what happens after an error or when a dialog closes. That’s often where the most useful design questions come up.',
    },
    {
      question: 'What would we learn by building it?',
      answer: 'When a flow is hard to explain in static screens, I like to bring a small coded prototype into the conversation. It gives engineers and product managers something specific to try, question and change.',
    },
  ],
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
