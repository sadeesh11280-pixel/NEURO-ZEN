/**
 * Challenge cards. Position in each list is the program day.
 * Week 1 is written; days 8-30 are still to come.
 */
import type { Goal, Language } from '@/game/types';

export type CardText = { title: string; task: string };
export type ChallengeCard = Record<Language, CardText>;

const card = (en: CardText, ta: CardText): ChallengeCard => ({ en, ta });

export const CARDS: Record<Goal, ChallengeCard[]> = {
  focus: [
    card(
      { title: 'Silence the noise', task: 'Turn off notifications for 3 apps that distract you the most.' },
      { title: 'சத்தத்தை அணைக்கவும்', task: 'உங்களை அதிகம் திசைதிருப்பும் 3 செயலிகளின் அறிவிப்புகளை அணைத்து வையுங்கள்.' },
    ),
    card(
      { title: 'One thing at a time', task: 'Choose one task and work only on it for 15 minutes. Keep your phone out of reach.' },
      { title: 'ஒரு நேரத்தில் ஒன்று', task: 'ஒரு வேலையைத் தேர்ந்தெடுத்து 15 நிமிடங்கள் அதை மட்டும் செய்யுங்கள். தொலைபேசியைக் கைக்கு எட்டாத இடத்தில் வையுங்கள்.' },
    ),
    card(
      { title: 'Phone-free meal', task: 'Eat one meal without looking at any screen.' },
      { title: 'தொலைபேசி இல்லாத உணவு', task: 'எந்தத் திரையையும் பார்க்காமல் ஒரு வேளை உணவு உண்ணுங்கள்.' },
    ),
    card(
      { title: 'Clean home screen', task: 'Move your most distracting apps off your first home screen.' },
      { title: 'தெளிவான முகப்புத் திரை', task: 'அதிகம் திசைதிருப்பும் செயலிகளை முதல் முகப்புத் திரையிலிருந்து நகர்த்துங்கள்.' },
    ),
    card(
      { title: 'Check your screen time', task: "Open your phone's screen time page. Write down yesterday's total and your most used app." },
      { title: 'திரை நேரத்தைப் பாருங்கள்', task: 'தொலைபேசியின் திரை நேரப் பக்கத்தைத் திறந்து, நேற்றைய மொத்த நேரத்தையும் அதிகம் பயன்படுத்திய செயலியையும் எழுதி வையுங்கள்.' },
    ),
    card(
      { title: 'Calm morning', task: 'Tomorrow or this morning, wait 20 minutes after waking before you open social media. Mark this once you have a plan or have done it.' },
      { title: 'அமைதியான காலை', task: 'காலையில் எழுந்த பிறகு 20 நிமிடங்கள் சமூக ஊடகங்களைத் திறக்காதீர்கள். இதைச் செய்த பிறகோ, நாளைக்கான திட்டம் வகுத்த பிறகோ குறியுங்கள்.' },
    ),
    card(
      { title: 'Deep 25', task: 'Do 25 minutes of focused work with your phone in another room.' },
      { title: 'ஆழ்ந்த 25', task: 'தொலைபேசியை வேறு அறையில் வைத்துவிட்டு, 25 நிமிடங்கள் முழுக் கவனத்துடன் வேலை செய்யுங்கள்.' },
    ),
  ],
  calm: [
    card(
      { title: 'Name three feelings', task: 'Pause and name up to three things you are feeling now. There are no wrong answers.' },
      { title: 'உணர்வுகளுக்குப் பெயரிடுங்கள்', task: 'சற்று நின்று, இப்போது நீங்கள் உணரும் மூன்று விஷயங்கள் வரை பெயரிடுங்கள். இதில் தவறான பதில் இல்லை.' },
    ),
    card(
      { title: 'Empty your head', task: 'Write down everything on your mind for 5 minutes. You do not need to fix any of it now.' },
      { title: 'மனதைக் காலி செய்யுங்கள்', task: 'மனதில் உள்ள அனைத்தையும் 5 நிமிடங்கள் எழுதுங்கள். இப்போதே எதையும் தீர்க்கத் தேவையில்லை.' },
    ),
    card(
      { title: 'Five senses', task: 'Notice 5 things you see, 4 you feel, 3 you hear, 2 you smell and 1 you taste.' },
      { title: 'ஐந்து புலன்கள்', task: 'நீங்கள் பார்க்கும் 5, தொட்டு உணரும் 4, கேட்கும் 3, நுகரும் 2, சுவைக்கும் 1 விஷயத்தைக் கவனியுங்கள்.' },
    ),
    card(
      { title: 'Quiet walk', task: 'Walk or move gently for 10 minutes without headphones. Notice what is around you.' },
      { title: 'அமைதியான நடை', task: 'ஹெட்போன் இல்லாமல் 10 நிமிடங்கள் நடக்கவும் அல்லது மென்மையாக அசையவும். சுற்றியுள்ளவற்றைக் கவனியுங்கள்.' },
    ),
    card(
      { title: 'Three good things', task: 'Write three things that went well today, however small.' },
      { title: 'மூன்று நல்ல விஷயங்கள்', task: 'இன்று நன்றாக நடந்த மூன்று விஷயங்களை எழுதுங்கள். அவை சிறியவையாக இருந்தாலும் பரவாயில்லை.' },
    ),
    card(
      { title: 'Worry sorting', task: 'Write one worry. Note what you can control about it, then choose one small next step.' },
      { title: 'கவலையைப் பிரித்துப் பாருங்கள்', task: 'ஒரு கவலையை எழுதுங்கள். அதில் உங்கள் கட்டுப்பாட்டில் உள்ளதைக் குறித்து, ஒரு சிறிய அடுத்த படியைத் தேர்ந்தெடுங்கள்.' },
    ),
    card(
      { title: 'Reach out', task: 'Send a kind message to someone you trust, or spend a few minutes talking with them.' },
      { title: 'ஒருவருடன் பேசுங்கள்', task: 'நீங்கள் நம்பும் ஒருவருக்கு அன்பான செய்தி அனுப்புங்கள், அல்லது சில நிமிடங்கள் அவருடன் பேசுங்கள்.' },
    ),
  ],
  habits: [
    card(
      { title: 'Make your bed', task: 'Make your bed or tidy the place where you sleep.' },
      { title: 'படுக்கையைச் சரிசெய்யுங்கள்', task: 'உங்கள் படுக்கையை அல்லது தூங்கும் இடத்தை ஒழுங்குபடுத்துங்கள்.' },
    ),
    card(
      { title: 'Tiny start', task: 'Pick one habit you want. Do a 2-minute version of it now.' },
      { title: 'சிறிய தொடக்கம்', task: 'நீங்கள் விரும்பும் ஒரு பழக்கத்தைத் தேர்ந்தெடுத்து, அதன் 2 நிமிட வடிவத்தை இப்போதே செய்யுங்கள்.' },
    ),
    card(
      { title: 'Plan tomorrow', task: 'Write the 3 most important things for tomorrow.' },
      { title: 'நாளையைத் திட்டமிடுங்கள்', task: 'நாளைக்கான மிக முக்கியமான 3 விஷயங்களை எழுதுங்கள்.' },
    ),
    card(
      { title: 'Habit anchor', task: 'Finish this sentence and follow it once: "After I ___, I will ___."' },
      { title: 'பழக்கத்தை இணையுங்கள்', task: '"நான் ___ செய்த பிறகு, ___ செய்வேன்" என்ற வாக்கியத்தை நிரப்பி, ஒருமுறை அதன்படி செய்யுங்கள்.' },
    ),
    card(
      { title: 'Do it first', task: 'Do one small task you have been putting off.' },
      { title: 'தள்ளிப்போட்டதைச் செய்யுங்கள்', task: 'நீங்கள் தள்ளிப்போட்டு வரும் ஒரு சிறிய வேலையைச் செய்து முடியுங்கள்.' },
    ),
    card(
      { title: 'Ten-minute tidy', task: 'Spend 10 minutes putting one area in order.' },
      { title: 'பத்து நிமிட ஒழுங்கு', task: 'ஒரு இடத்தை 10 நிமிடங்கள் ஒழுங்குபடுத்துங்கள்.' },
    ),
    card(
      { title: 'Weekly look back', task: 'Write which habit was easiest this week, which was hardest, and one change to try.' },
      { title: 'வாரத்தைத் திரும்பிப் பாருங்கள்', task: 'இந்த வாரம் எந்தப் பழக்கம் எளிதாக இருந்தது, எது கடினமாக இருந்தது, எந்த ஒரு மாற்றத்தை முயல்வீர்கள் என்று எழுதுங்கள்.' },
    ),
  ],
  urges: [
    card(
      { title: 'Know your reason', task: 'Write one habit you want to change and why it matters to you.' },
      { title: 'உங்கள் காரணத்தை அறியுங்கள்', task: 'நீங்கள் மாற்ற விரும்பும் ஒரு பழக்கத்தையும், அது ஏன் உங்களுக்கு முக்கியம் என்பதையும் எழுதுங்கள்.' },
    ),
    card(
      { title: 'Find your triggers', task: 'Write when and where the urge usually starts, and how you feel just before it.' },
      { title: 'தூண்டுபவற்றைக் கண்டறியுங்கள்', task: 'தூண்டுதல் வழக்கமாக எப்போது, எங்கே தொடங்குகிறது, அதற்குச் சற்று முன் எப்படி உணர்கிறீர்கள் என்று எழுதுங்கள்.' },
    ),
    card(
      { title: 'Wait ten', task: 'The next time a mild urge appears, wait 10 minutes and do something else. If none appears, plan what you will do.' },
      { title: 'பத்து நிமிடம் காத்திருங்கள்', task: 'அடுத்த முறை லேசான தூண்டுதல் தோன்றும்போது, 10 நிமிடங்கள் காத்திருந்து வேறு ஒன்றைச் செய்யுங்கள். தோன்றவில்லை என்றால், என்ன செய்வீர்கள் என்று திட்டமிடுங்கள்.' },
    ),
    card(
      { title: 'Swap list', task: 'List 3 healthy things you can do instead when an urge comes.' },
      { title: 'மாற்றுப் பட்டியல்', task: 'தூண்டுதல் வரும்போது அதற்குப் பதிலாகச் செய்யக்கூடிய 3 ஆரோக்கியமான செயல்களைப் பட்டியலிடுங்கள்.' },
    ),
    card(
      { title: 'Add distance', task: 'Make the habit harder to start: move or remove one thing that makes it easy.' },
      { title: 'இடைவெளி உருவாக்குங்கள்', task: 'அந்தப் பழக்கத்தைத் தொடங்குவதைக் கடினமாக்குங்கள்: அதை எளிதாக்கும் ஒன்றை நகர்த்துங்கள் அல்லது அகற்றுங்கள்.' },
    ),
    card(
      { title: 'Your support person', task: 'Think of one trusted person you can contact when it gets hard. Save their number.' },
      { title: 'உங்கள் துணை நபர்', task: 'கடினமான நேரத்தில் தொடர்புகொள்ளக்கூடிய நம்பகமான ஒருவரை நினைத்து, அவரது எண்ணைச் சேமித்து வையுங்கள்.' },
    ),
    card(
      { title: 'Be kind and reset', task: 'Write what you would say to a friend after a slip. Read it to yourself.' },
      { title: 'கனிவுடன் மீண்டும் தொடங்குங்கள்', task: 'ஒரு நண்பர் தவறிவிட்டால் அவரிடம் என்ன சொல்வீர்கள் என்று எழுதி, அதை உங்களுக்கே வாசியுங்கள்.' },
    ),
  ],
};

/** Days without their own card yet repeat the week 1 cards. */
export function cardForDay(goal: Goal, day: number): ChallengeCard {
  const list = CARDS[goal];
  return list[(day - 1) % list.length];
}
