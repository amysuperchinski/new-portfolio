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
    'That curiosity has taken me from visual design to building digital products, and occasionally down some very interesting rabbit holes.',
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
