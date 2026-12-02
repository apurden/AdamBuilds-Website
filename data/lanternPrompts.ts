// The starter prompts from the video "I Gave Claude My Song. It Drew Every
// Frame of This Music Video" (Little Lantern Light, Dec 2026).
// They follow the four decisions in the video (the song's word timings, the
// look, 2D or 3D, the notes), written so they work for anyone's song.
// Not typed word for word in the recording: that build grew over many messages.

export type LanternPrompt = {
  id: string;
  title: string;
  when: string;
  text: string;
  note?: string;
};

export const LANTERN_PROMPTS: LanternPrompt[] = [
  {
    id: 'setup',
    title: 'Get the word timings and a storyboard',
    when: 'Start here, in Claude Code, in a new folder with your song file and lyrics in it.',
    text: `I want to make an animated music video for my song, with every frame drawn in code. No AI images and no AI video.

My song is [song file name] in this folder, and the lyrics are in [lyrics file name]. The song is about [one or two sentences: the story or the feeling].

First, get the exact time every word is sung. If the Suno connector is available, use Suno's lyric timing for my song "[song title in Suno]". If it isn't, find another way to get word-by-word timings from the audio file and tell me what you used. Save the timings to a file, then show me when each verse and chorus starts so I can check them.

Then write a storyboard: one shot for every lyric line, with its start and end time, what we see, and which moment lands on which word. Keep it simple enough to build. Don't build anything yet.`,
    note: 'The word timings are the whole trick. Claude can\'t hear your song, but once it knows the second each word is sung, it can make things happen right on the beat.',
  },
  {
    id: 'look',
    title: 'Find the look',
    when: 'Same chat, after you have checked the timings and the storyboard.',
    text: `Make the same 8 seconds of the song, from [start time] to [end time], in 5 very different styles so I can compare them. For example: paper cut-outs, stained glass, a watercolor storybook, a woodcut print and shadow puppets. Same characters, same moment, same timing.

Render each one as a short video with the song playing and the style number in the corner, then join them into one video so I can watch them back to back.`,
    note: 'Can\'t decide? Ask for five more, or ask Claude to combine your two favorites. I liked the pop-up paper and the mid-century picture book, and Claude put them together.',
  },
  {
    id: '3d-test',
    title: 'Test the hardest moment first',
    when: 'Same chat, once you have picked a style.',
    text: `Use style [number]. Before you build the whole song, build a 15-second test of the hardest moment, from [start time] to [end time], in Three.js in a web page: layered cut-outs with real depth, soft light, and slow camera moves.

Render it to a 1920x1080 video at 30 frames a second with the song, and tell me how long one frame takes to render.`,
    note: 'Three.js is free and draws 3D right in a web browser. Want to compare? Ask for the same 15 seconds in flat 2D too. In my video the 3D version won, at about a quarter of a second a frame on my computer.',
  },
  {
    id: 'build',
    title: 'Build the whole video, and check it',
    when: 'Same chat, once the test looks right.',
    text: `Build the full video from the storyboard, in the same style and with the same Three.js setup as the test. Put every moment on its word time. Never cut hard between scenes: [fade between them / make every scene a page in a storybook: pull back, turn the page, then move into the next picture].

Before you send me anything, check it yourself. Render one frame for every second of the video and look at every one. Check every face (both eyes there, nothing covering it), every hand and arm, which way each character is facing, that heads and props stay in the frame, and that there are no black boxes, flicker or stray objects. Fix what you find. Then tell me honestly what you checked and what you didn't.`,
    note: 'Without the checking part, Claude may only look for technical problems. Mine missed a covered face, a missing eye and a child waving the wrong way until I asked.',
  },
  {
    id: 'notes',
    title: 'Give notes Claude can fix fast',
    when: 'Every time you watch a new version.',
    text: `At [time], [what is wrong]. I want [what you want instead].`,
    note: 'One note per line, each with a timestamp. For example: "At 2:48, his boots flicker through his robe. Put them behind the robe." My video took about five full versions before I was happy.',
  },
];
