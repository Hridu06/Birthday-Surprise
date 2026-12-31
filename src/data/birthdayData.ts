/**
 * Everything personal lives in this file.
 *
 * Search for "REPLACE" to find each placeholder. To use your own photos, copy
 * them into src/assets/images and change the matching import path below.
 *
 * Text comes in pairs: `en` shows in English and `bn` in Bangla. Text that should
 * be the same in both can be a plain string, such as brotherName: 'Rafi'.
 */
import blowSound from '../assets/audio/blow.mp3'
import celebrateSound from '../assets/audio/celebrate.mp3'
import correctSound from '../assets/audio/correct.mp3'
import fireworkSound from '../assets/audio/firework.mp3'
import music from '../assets/audio/music.mp3'
import openSound from '../assets/audio/open.mp3'
import popSound from '../assets/audio/pop.mp3'
import tapSound from '../assets/audio/tap.mp3'
import wrongSound from '../assets/audio/wrong.mp3'
// To change a photo, add it to this folder and point the import at it.
import memory01 from '../assets/images/Image - 01 (cropped).jpeg'
import memory02 from '../assets/images/Image - 02.jpeg'
import memory03 from '../assets/images/Image - 03.jpeg'
import memory04 from '../assets/images/Image - 06.jpeg'
import memory05 from '../assets/images/Image - 07.jpeg'
import memory06 from '../assets/images/Image - 04.jpeg'
import memory07 from '../assets/images/Image - 08.jpeg'
import birthdayPortrait from '../assets/images/Birthday portrait (cropped).jpeg'
import iceCreamPhoto from '../assets/images/Image - 05.jpeg'
import redWatch from '../assets/images/Red watch.svg'
import studyVideoCover from '../assets/images/Video - 01 (cover).jpeg'
import studyVideo from '../assets/video/Video - 01.mp4'
import type { BirthdayData } from '../types'

export const birthdayData: BirthdayData = {
  // His name or nickname
  brotherName: { en: 'Mursalin', bn: 'মুরসালিন' },

  // His date of birth as YYYY-MM-DD, or null to leave it out.
  birthDate: '2016-12-31',
  birthDateNote: { en: 'the day you came to us', bn: 'যেদিন তুমি আমাদের কাছে এলে' },

  profilePhoto: {
    src: birthdayPortrait,
    alt: {
      en: 'Mursalin on the sofa with an ice cream, some of it still on his face',
      bn: 'সোফায় বসে আইসক্রিম হাতে মুরসালিন, মুখেও একটু আইসক্রিম লেগে আছে',
    },
  },

  // Your greeting
  greeting: {
    en: 'Another year taller, louder and funnier. Many happy returns of the day, and may Allah make your future bright.',
    bn: 'আরও এক বছর বড় হলে, আরও দুষ্টু, আরও মজার। এই দিনটা বারবার ফিরে আসুক, আল্লাহ তোমার ভবিষ্যৎ অনেক উজ্জ্বল করুন।',
  },

  // Captions and descriptions. Add, remove or reorder photos freely.
  memories: [
    {
      src: memory01,
      alt: {
        en: "Baby Mursalin sitting on his grandmother's lap",
        bn: 'দাদির কোলে বসে আছে ছোট্ট মুরসালিন',
      },
      caption: { en: 'Safe on Dadi’s lap', bn: 'দাদির কোলে ছোট্ট মুরসালিন' },
      position: '50% 0%',
    },
    {
      src: memory02,
      alt: {
        en: 'Little Mursalin in a red T-shirt, close to the camera',
        bn: 'লাল গেঞ্জি পরা ছোট্ট মুরসালিন',
      },
      caption: { en: 'That look means trouble', bn: 'এই চাহনি মানেই দুষ্টুমি' },
      position: '50% 0%',
    },
    {
      src: iceCreamPhoto,
      alt: {
        en: 'Mursalin holding an ice cream, with a white ice cream moustache',
        bn: 'আইসক্রিম হাতে মুরসালিন, মুখে আইসক্রিমের সাদা গোঁফ',
      },
      caption: { en: 'The ice cream moustache', bn: 'আইসক্রিমের গোঁফ' },
      position: '50% 20%',
    },
    {
      src: memory03,
      alt: {
        en: 'Mursalin asleep on the sofa with his hand under his cheek',
        bn: 'গালের নিচে হাত রেখে সোফায় ঘুমাচ্ছে মুরসালিন',
      },
      caption: { en: 'Finally, some peace and quiet', bn: 'অবশেষে বাসাটা একটু শান্ত' },
      position: '100% 50%',
    },
    {
      src: memory04,
      alt: {
        en: 'Mursalin crying beside the sofa',
        bn: 'সোফার পাশে দাঁড়িয়ে কাঁদছে মুরসালিন',
      },
      caption: { en: 'Superpower activated!', bn: 'সুপার পাওয়ার চালু!' },
      position: '50% 0%',
    },
    {
      src: studyVideoCover,
      video: studyVideo,
      alt: {
        en: 'Mursalin in tears on the sofa because it is time to study',
        bn: 'পড়তে বসতে হবে বলে সোফায় বসে কাঁদছে মুরসালিন',
      },
      caption: { en: 'Study time, every time', bn: 'পড়াতে বসলেই যা হতো' },
      position: '50% 20%',
    },
    {
      src: memory05,
      alt: {
        en: 'Mursalin grinning with all his teeth showing',
        bn: 'সব দাঁত বের করে হাসছে মুরসালিন',
      },
      caption: { en: 'The next minute, this', bn: 'এই আবার হাসি' },
      position: '50% 60%',
    },
    {
      src: memory06,
      alt: {
        en: 'Mursalin smiling in a bright pink polo shirt',
        bn: 'গোলাপি পোলো শার্ট পরে হাসছে মুরসালিন',
      },
      caption: { en: 'Our little hero', bn: 'আমাদের ছোট্ট হিরো' },
      position: '50% 10%',
    },
    {
      src: memory07,
      alt: {
        en: 'Mursalin in silhouette against a hazy sun over the city',
        bn: 'শহরের ওপর ঝাপসা সূর্য, সামনে মুরসালিনের ছায়া',
      },
      caption: { en: 'The whole sky is yours', bn: 'পুরো আকাশটাই তোমার' },
      position: '50% 30%',
    },
  ],

  quiz: {
    // Questions, options and notes. correctIndex counts from 0.
    questions: [
      {
        question: {
          en: 'What did I call you because you asked so many questions?',
          bn: 'এত প্রশ্ন করতে বলে আমি তোমাকে কী নামে ডাকতাম?',
        },
        options: {
          en: ['Proshnochondro', 'Professor', 'Little Google', 'Mr. Why'],
          bn: ['প্রশ্নচন্দ্র', 'প্রফেসর সাহেব', 'ছোট গুগল', 'কেন-কেন বাবু'],
        },
        correctIndex: 0,
        correctNote: {
          en: 'Yes! The one and only Proshnochondro.',
          bn: 'হ্যাঁ! একমাত্র প্রশ্নচন্দ্র, আর কেউ না।',
        },
        wrongNote: {
          en: 'It was Proshnochondro! How could you forget?',
          bn: 'প্রশ্নচন্দ্র! নিজের নামটাই ভুলে গেলে?',
        },
      },
      {
        question: {
          en: 'What was your famous question about trains?',
          bn: 'ট্রেন নিয়ে তোমার বিখ্যাত প্রশ্নটা কী ছিল?',
        },
        options: {
          en: ['Where does it sleep?', 'How many wheels does it have?', 'Can I drive it?', 'Why is it so long?'],
          bn: ['ট্রেন কোথায় ঘুমায়?', 'ট্রেনের কয়টা চাকা?', 'আমি চালাতে পারি?', 'ট্রেন এত লম্বা কেন?'],
        },
        correctIndex: 1,
        correctNote: {
          en: 'Correct! And I am still counting.',
          bn: 'ঠিক! আমি কিন্তু এখনো গুনছি।',
        },
        wrongNote: {
          en: 'You asked how many wheels it has. I am still counting.',
          bn: 'ট্রেনের কয়টা চাকা! আমি এখনো গুনছি।',
        },
      },
      {
        question: {
          en: 'You used to ask why birds fly. Now you tell me!',
          bn: 'পাখি কেন আকাশে ওড়ে, তুমি জানতে চাইতে। এবার তুমিই বলো!',
        },
        options: {
          en: ['No bus fare up there', 'To catch kites', 'They have wings', 'To skip school'],
          bn: ['বাস ভাড়া লাগে না বলে', 'ঘুড়ি ধরতে', 'ডানা আছে বলে', 'স্কুল ফাঁকি দিতে'],
        },
        correctIndex: 2,
        correctNote: {
          en: 'Right! Proshnochondro now has answers too.',
          bn: 'ঠিক! প্রশ্নচন্দ্র এখন উত্তরও দিতে পারে।',
        },
        wrongNote: {
          en: 'Because they have wings! But I like your answer too.',
          bn: 'ডানা আছে বলে! তবে তোমার উত্তরটাও মন্দ না।',
        },
      },
      {
        question: {
          en: 'What was your superpower when you wanted something?',
          bn: 'কিছু আদায় করতে তোমার সুপার পাওয়ার কী ছিল?',
        },
        options: {
          en: ['Flying', 'Turning invisible', 'Asking politely', 'Crying very loudly'],
          bn: ['উড়ে যাওয়া', 'অদৃশ্য হওয়া', 'ভদ্রভাবে চাওয়া', 'জোরে জোরে কান্না'],
        },
        correctIndex: 3,
        correctNote: {
          en: 'Correct! Loud crying, with extra screaming.',
          bn: 'ঠিক! জোরে কান্না, সঙ্গে ফ্রি চিৎকার।',
        },
        wrongNote: {
          en: 'It was crying! Very loudly, with extra screaming.',
          bn: 'কান্না! জোরে জোরে, সঙ্গে ফ্রি চিৎকার।',
        },
      },
      {
        question: { en: 'How proud of you am I?', bn: 'তোমাকে নিয়ে আমি কতটা গর্বিত?' },
        options: {
          en: ['A little', 'Quite a bit', 'A lot', 'More than I ever say'],
          bn: ['একটু', 'বেশ খানিকটা', 'অনেক', 'যতটা বলি তার চেয়ে বেশি'],
        },
        correctIndex: 3,
        correctNote: {
          en: 'Exactly. I should say it more often.',
          bn: 'একদম ঠিক। কথাটা আমার আরও বেশি বলা উচিত।',
        },
        wrongNote: {
          en: 'More than I ever say. So I am saying it here.',
          bn: 'যতটা বলি, তার চেয়ে অনেক বেশি। তাই এখানে বলে দিলাম।',
        },
      },
    ],
    // Listed from best to worst. The last one should have minScore 0.
    verdicts: [
      { minScore: 5, title: { en: 'A perfect score!', bn: 'একদম ফুল মার্কস!' }, message: {
          en: 'You know us better than anyone alive.',
          bn: 'আমাদের তোমার চেয়ে ভালো কেউ চেনে না।',
        } },
      { minScore: 3, title: { en: 'Certified brother', bn: 'খাঁটি ভাই' }, message: {
          en: 'You have clearly been paying attention.',
          bn: 'বোঝাই যাচ্ছে, তুমি সব খেয়াল করেছ।',
        } },
      { minScore: 0, title: { en: 'Still my favourite', bn: 'তবুও তুমিই আমার প্রিয়' }, message: {
          en: 'We obviously need to spend more time together.',
          bn: 'আমাদের একসঙ্গে আরও সময় কাটানো দরকার।',
        } },
    ],
  },

  // REPLACE: write this one yourself. It is the part he will remember.
  letter: {
    salutation: { en: 'To the honourable Proshnochondro,', bn: 'মাননীয় প্রশ্নচন্দ্র সাহেব,' },
    paragraphs: {
      en: [
        'Congratulations, you are ten! Your age now has two digits. Your ice cream moustache, however, has not changed at all.',
        'I looked at your old photos while making this. In one you are crying, in the next you are showing all your teeth. Even the weather does not change that fast! And the way you cried at study time, I nearly cried too.',
        'When you were little, you used to ask how many wheels a train has. I am still counting them! Every time I get close, the train leaves. Please do not ask anything new until I finish.',
        'Now one serious line, so no laughing: I pray that your future is very bright. You are reading Nazera, and soon you will begin Hifz. Take it little by little. May Allah make it easy for you.',
        'One more thing: there have been a few too many lies lately, so let us cut down! One lie needs ten more to hide it, and who has the energy? The real hero is the one brave enough to tell the truth.',
        'Okay, serious part over. Play a lot, laugh a lot, and keep the questions coming. If anything feels too hard, come straight to me. I am always on your team.',
      ],
      bn: [
        'অভিনন্দন, তোমার বয়স এখন দশ! বয়স এক অঙ্ক থেকে দুই অঙ্কে উঠে গেল, কিন্তু আইসক্রিমের গোঁফটা সেই আগের মতোই আছে।',
        'এটা বানাতে গিয়ে তোমার পুরোনো ছবি দেখছিলাম। একটাতে কাঁদছো, পরেরটাতেই সব দাঁত বের করে হাসছো। আবহাওয়াও এত তাড়াতাড়ি বদলায় না! আর পড়তে বসলে যে কান্নাটা দিতে, শুনে আমারও কান্না পেত।',
        'ছোটবেলায় তুমি জানতে চাইতে, ট্রেনের কয়টা চাকা? সেই চাকা আমি এখনো গুনছি! গোনা শেষ হওয়ার আগেই প্রতিবার ট্রেন ছেড়ে দেয়। শেষ না হওয়া পর্যন্ত নতুন প্রশ্ন করা নিষেধ।',
        'এবার একটা সিরিয়াস কথা, হাসবে না কিন্তু: দোয়া করি, তোমার ভবিষ্যৎ অনেক উজ্জ্বল হোক। তুমি নাজেরা পড়ছো, সামনে হিফজ শুরু করবে। একটু একটু করেই হবে। আল্লাহ তোমার জন্য সহজ করে দিন।',
        'আরেকটা কথা, ইদানীং মিথ্যা একটু বেশি হয়ে যাচ্ছে, এটা কমাতে হবে! একটা মিথ্যা ঢাকতে আরও দশটা লাগে, এত কষ্টের দরকার কী? সত্যি বলার সাহস যার আছে, সে-ই আসল হিরো।',
        'ব্যস, সিরিয়াস কথা শেষ। অনেক খেলো, অনেক হাসো, আর প্রশ্ন চালিয়ে যাও। কিছু কঠিন মনে হলে সোজা আমার কাছে চলে এসো, আমি সবসময় তোমার দলে।',
      ],
    },
    signOff: { en: 'With love,', bn: 'ভালোবাসা নিয়ে,' },
    signature: { en: 'Your big brother', bn: 'তোমার বড় ভাই' },
  },

  /*
   * The real gift: a red watch. The picture is a drawing; to show the real one,
   * add its photo to src/assets/images and point `redWatch` at it. `media` is optional and can be one of:
   *   media: { type: 'image', src: giftPhoto, alt: { en: 'Your new bike', bn: 'তোমার নতুন সাইকেল' } }
   *   media: { type: 'video', src: giftVideo, label: 'A message from the family' }
   * Import the file at the top of this file, the same way as the photos.
   */
  gift: {
    title: { en: 'A red watch, just for you!', bn: 'তোমার জন্য একটা লাল ঘড়ি!' },
    message: {
      en: 'You are ten now, so you need a watch of your own. From today, “I didn’t notice the time” no longer works as an excuse!',
      bn: 'দশ বছর হয়ে গেল, এখন তো নিজের একটা ঘড়ি লাগেই। আজ থেকে কিন্তু “সময় খেয়াল করিনি” বললে আর চলবে না!',
    },
    media: {
      type: 'image',
      src: redWatch,
      alt: { en: 'A red digital watch', bn: 'লাল রঙের একটা ডিজিটাল ঘড়ি' },
    },
  },

  finale: {
    quote: {
      en: 'Dream big. The whole sky is yours.',
      bn: 'বড় বড় স্বপ্ন দেখো। পুরো আকাশটাই তোমার।',
    },
    wish: { en: 'Happy Birthday, Brother!', bn: 'শুভ জন্মদিন, ভাই!' },
  },

  // To change a sound, replace the file in src/assets/audio and keep its name.
  audio: {
    music,
    musicVolume: 0.35,
    soundVolume: 0.6,
    sounds: {
      open: openSound,
      tap: tapSound,
      pop: popSound,
      blow: blowSound,
      correct: correctSound,
      wrong: wrongSound,
      celebrate: celebrateSound,
      firework: fireworkSound,
    },
  },
}
