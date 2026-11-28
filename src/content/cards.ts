/**
 * Challenge cards. Position in each list is the program day.
 * Every goal has one card for each of the 30 days.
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
    card(
      { title: 'Message times', task: 'Pick 3 times today to check messages. Between those times, leave non-urgent messages for later.' },
      { title: 'செய்திகளுக்கான நேரம்', task: 'இன்று செய்திகளைப் பார்க்க 3 நேரங்களைத் தேர்ந்தெடுங்கள். இடைப்பட்ட நேரத்தில், அவசரமில்லாத செய்திகளைப் பிறகு பார்க்க விட்டுவிடுங்கள்.' },
    ),
    card(
      { title: 'Clear your space', task: 'Before your next task, remove everything from your work area that you do not need for it.' },
      { title: 'இடத்தை ஒழுங்குபடுத்துங்கள்', task: 'அடுத்த வேலையைத் தொடங்கும் முன், அதற்குத் தேவையில்லாத அனைத்தையும் வேலை செய்யும் இடத்திலிருந்து அகற்றுங்கள்.' },
    ),
    card(
      { title: 'Only what you need', task: 'For 20 minutes, keep open only the apps and browser tabs that your task needs.' },
      { title: 'தேவையானவை மட்டும்', task: '20 நிமிடங்களுக்கு, உங்கள் வேலைக்குத் தேவையான செயலிகளையும் உலாவித் தாவல்களையும் மட்டும் திறந்து வையுங்கள்.' },
    ),
    card(
      { title: 'A quieter screen', task: 'Use your phone in grayscale or bedtime mode for one hour. If it has neither, lower the brightness and keep it face down when not in use.' },
      { title: 'அமைதியான திரை', task: 'ஒரு மணி நேரம் தொலைபேசியைக் கருப்பு-வெள்ளை அல்லது உறக்க நேரப் பயன்முறையில் பயன்படுத்துங்கள். அந்த வசதி இல்லையென்றால், திரை ஒளியைக் குறைத்து, பயன்படுத்தாதபோது திரையைக் கீழ்நோக்கி வையுங்கள்.' },
    ),
    card(
      { title: 'Pause before unlocking', task: 'The next 5 times you reach for your phone, pause and name why you want it before you unlock it.' },
      { title: 'திறக்கும் முன் ஒரு நிறுத்தம்', task: 'அடுத்த 5 முறை தொலைபேசியை எடுக்கும்போது, திறப்பதற்கு முன் சற்று நின்று, ஏன் எடுக்கிறீர்கள் என்று சொல்லிக்கொள்ளுங்கள்.' },
    ),
    card(
      { title: 'Offline half hour', task: 'Pick a time when you do not need to be reachable. Spend 30 minutes on something away from all screens.' },
      { title: 'திரையில்லாத அரை மணி நேரம்', task: 'உங்களை யாரும் தொடர்புகொள்ள வேண்டிய அவசியம் இல்லாத நேரத்தைத் தேர்ந்தெடுங்கள். 30 நிமிடங்கள் எந்தத் திரையும் இல்லாத ஒன்றைச் செய்யுங்கள்.' },
    ),
    card(
      { title: 'Deep 30', task: 'Do 30 minutes of focused work with your phone in another room. Afterwards, note what helped you stay with it.' },
      { title: 'ஆழ்ந்த 30', task: 'தொலைபேசியை வேறு அறையில் வைத்துவிட்டு, 30 நிமிடங்கள் முழுக் கவனத்துடன் வேலை செய்யுங்கள். பிறகு, கவனம் சிதறாமல் இருக்க எது உதவியது என்று குறித்து வையுங்கள்.' },
    ),
    card(
      { title: 'Plan a focus block', task: 'Choose one task, a time to do it and what "finished" will look like. Then work on it for 10 minutes.' },
      { title: 'கவன நேரத்தைத் திட்டமிடுங்கள்', task: 'ஒரு வேலை, அதைச் செய்யும் நேரம், எந்த நிலையில் அது முடிந்ததாகக் கருதுவீர்கள் என்பதைத் தீர்மானியுங்கள். பிறகு 10 நிமிடங்கள் அந்த வேலையைச் செய்யுங்கள்.' },
    ),
    card(
      { title: 'Park the distraction', task: 'Work for 20 minutes with paper beside you. When an unrelated thought comes, write it down for later and return to your task.' },
      { title: 'கவனச்சிதறலை ஒதுக்கி வையுங்கள்', task: 'பக்கத்தில் ஒரு தாளை வைத்துக்கொண்டு 20 நிமிடங்கள் வேலை செய்யுங்கள். தொடர்பில்லாத எண்ணம் வந்தால், பிறகு பார்க்க அதை எழுதி வைத்துவிட்டு, வேலைக்குத் திரும்புங்கள்.' },
    ),
    card(
      { title: 'A bedtime for your phone', task: 'Choose a time to put your phone away tonight, away from your bed if you can. If you need it for alarms or urgent calls, keep the sound on where you can hear it.' },
      { title: 'தொலைபேசிக்கும் உறக்க நேரம்', task: 'இன்றிரவு தொலைபேசியை ஒதுக்கி வைக்கும் நேரத்தைத் தீர்மானியுங்கள்; முடிந்தால் படுக்கையிலிருந்து தள்ளி வையுங்கள். அலாரம் அல்லது அவசர அழைப்புக்குத் தேவையென்றால், ஒலி கேட்கும் இடத்தில் ஒலியை இயக்கி வையுங்கள்.' },
    ),
    card(
      { title: 'Tidy your feed', task: 'Mute or unfollow up to 5 accounts that pull you into scrolling or leave you feeling worse.' },
      { title: 'உங்கள் ஃபீடைச் சீரமையுங்கள்', task: 'உங்களை நீண்ட நேரம் ஸ்க்ரோல் செய்ய வைக்கும் அல்லது மனதைச் சோர்வடையச் செய்யும் கணக்குகளில் 5 வரை, ஒலியடக்குங்கள் அல்லது பின்தொடர்வதை நிறுத்துங்கள்.' },
    ),
    card(
      { title: 'One screen at a time', task: 'For one hour, use no more than one screen at once. For example, put your phone aside while you watch something.' },
      { title: 'ஒரு நேரத்தில் ஒரே திரை', task: 'ஒரு மணி நேரம், ஒரே சமயத்தில் ஒரு திரைக்கு மேல் பயன்படுத்தாதீர்கள். உதாரணமாக, ஏதாவது பார்க்கும்போது தொலைபேசியை ஒதுக்கி வையுங்கள்.' },
    ),
    card(
      { title: 'Deep 35', task: 'Do 35 minutes of focused work with notifications off. Keep your phone away unless you need to be reachable.' },
      { title: 'ஆழ்ந்த 35', task: 'அறிவிப்புகளை அணைத்துவிட்டு, 35 நிமிடங்கள் முழுக் கவனத்துடன் வேலை செய்யுங்கள். உங்களைத் தொடர்புகொள்ள வேண்டிய அவசியம் இல்லையென்றால், தொலைபேசியைத் தள்ளி வையுங்கள்.' },
    ),
    card(
      { title: 'Compare your screen time', task: "Check yesterday's screen time and compare it with any note you made earlier. Without judging yourself, choose one change to keep." },
      { title: 'திரை நேரத்தை ஒப்பிடுங்கள்', task: 'நேற்றைய திரை நேரத்தைப் பார்த்து, முன்பு குறித்து வைத்திருந்தால் அதனுடன் ஒப்பிடுங்கள். உங்களைக் குறை சொல்லாமல், தொடர வேண்டிய ஒரு மாற்றத்தைத் தேர்ந்தெடுங்கள்.' },
    ),
    card(
      { title: 'Protect your best time', task: 'Notice when you usually focus best. Reserve 20 minutes at that time for something important to you.' },
      { title: 'சிறந்த நேரத்தைப் பாதுகாக்கவும்', task: 'வழக்கமாக எப்போது நன்றாகக் கவனம் செலுத்த முடிகிறது என்று பாருங்கள். அந்த நேரத்தில், உங்களுக்கு முக்கியமான ஒன்றுக்காக 20 நிமிடங்களை ஒதுக்குங்கள்.' },
    ),
    card(
      { title: 'Check your alerts again', task: 'Open your notification settings. Turn off alerts you do not need, and keep the ones that matter for safety, family or work.' },
      { title: 'அறிவிப்புகளை மீண்டும் சரிபாருங்கள்', task: 'அறிவிப்பு அமைப்புகளுக்குச் செல்லுங்கள். தேவையில்லாதவற்றை அணையுங்கள்; பாதுகாப்பு, குடும்பம் அல்லது வேலைக்கு முக்கியமானவற்றை இயக்கத்தில் வையுங்கள்.' },
    ),
    card(
      { title: 'Finish one thing', task: 'Choose a small unfinished task. Complete it before you start something else.' },
      { title: 'ஒன்றை முடித்துவிடுங்கள்', task: 'முடிக்காமல் இருக்கும் ஒரு சிறிய வேலையைத் தேர்ந்தெடுங்கள். வேறொன்றைத் தொடங்கும் முன் அதை முடியுங்கள்.' },
    ),
    card(
      { title: 'Five minutes of nothing', task: 'When it is safe to do so, sit or wait for 5 minutes without your phone or other entertainment. Notice the urge to fill the time.' },
      { title: 'ஐந்து நிமிடம் எதுவும் இல்லாமல்', task: 'பாதுகாப்பான நேரத்தில், தொலைபேசியோ வேறு பொழுதுபோக்கோ இல்லாமல் 5 நிமிடங்கள் அமர்ந்திருங்கள் அல்லது காத்திருங்கள். அந்த நேரத்தை ஏதாவது செய்து நிரப்பத் தோன்றும் உந்துதலைக் கவனியுங்கள்.' },
    ),
    card(
      { title: 'Deep 40', task: 'Do 40 minutes of focused work with notifications off. Take a short break whenever you need one.' },
      { title: 'ஆழ்ந்த 40', task: 'அறிவிப்புகளை அணைத்துவிட்டு, 40 நிமிடங்கள் முழுக் கவனத்துடன் வேலை செய்யுங்கள். தேவைப்படும்போது சிறிய இடைவேளை எடுங்கள்.' },
    ),
    card(
      { title: 'Offline hour', task: 'Choose a time when you do not need to be reachable. Spend one hour away from all screens.' },
      { title: 'திரையில்லாத ஒரு மணி நேரம்', task: 'உங்களைத் தொடர்புகொள்ள வேண்டிய அவசியம் இல்லாத நேரத்தைத் தேர்ந்தெடுங்கள். ஒரு மணி நேரம் எல்லாத் திரைகளிலிருந்தும் விலகி இருங்கள்.' },
    ),
    card(
      { title: 'Write your phone rules', task: 'Write 3 simple rules for how you want to use your phone, such as where it stays while you work.' },
      { title: 'தொலைபேசி விதிகளை எழுதுங்கள்', task: 'நீங்கள் தொலைபேசியை எப்படிப் பயன்படுத்த விரும்புகிறீர்கள் என்பதற்கு 3 எளிய விதிகளை எழுதுங்கள். உதாரணம்: வேலை செய்யும்போது அது எங்கே இருக்க வேண்டும்.' },
    ),
    card(
      { title: 'Plan for drifting back', task: 'Write one sign that distraction is taking over again, and the first thing you will do when you notice it.' },
      { title: 'மீண்டும் சிதறினால் என்ன செய்வது', task: 'கவனச்சிதறல் மீண்டும் அதிகரிக்கிறது என்பதற்கான ஒரு அறிகுறியையும், அதைக் கவனித்ததும் நீங்கள் செய்யும் முதல் செயலையும் எழுதுங்கள்.' },
    ),
    card(
      { title: 'Your focus plan', task: 'Choose up to 3 focus practices that helped you. Write when you will use each one after today.' },
      { title: 'உங்கள் கவனத் திட்டம்', task: 'உங்களுக்கு உதவிய கவனப் பயிற்சிகளில் 3 வரை தேர்ந்தெடுங்கள். இன்றைக்குப் பிறகு ஒவ்வொன்றையும் எப்போது செய்வீர்கள் என்று எழுதுங்கள்.' },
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
    card(
      { title: 'Soften your body', task: 'Spend 5 minutes moving your attention from your feet to your face. Let each part relax as much as is comfortable.' },
      { title: 'உடலைத் தளர்த்துங்கள்', task: '5 நிமிடங்கள் உங்கள் கவனத்தைப் பாதங்களிலிருந்து முகம் வரை மெதுவாகக் கொண்டு செல்லுங்கள். ஒவ்வொரு பகுதியையும் வசதியான அளவுக்குத் தளர விடுங்கள்.' },
    ),
    card(
      { title: 'Name the thought', task: 'Notice one thought that keeps returning. Say to yourself: "I am having the thought that..." and finish the sentence.' },
      { title: 'எண்ணத்தைக் கவனியுங்கள்', task: 'மீண்டும் மீண்டும் வரும் ஒரு எண்ணத்தைக் கவனியுங்கள். "எனக்கு இப்போது ___ என்ற எண்ணம் வருகிறது" என்று உங்களுக்குள் சொல்லுங்கள்.' },
    ),
    card(
      { title: 'Look outside', task: 'Spend 3 minutes watching the sky, a tree or something else in nature, from outdoors or through a window.' },
      { title: 'வெளியே பாருங்கள்', task: 'வெளியில் நின்றோ ஜன்னல் வழியாகவோ, வானம், மரம் அல்லது வேறு ஓர் இயற்கைக் காட்சியை 3 நிமிடங்கள் பாருங்கள்.' },
    ),
    card(
      { title: 'Slow sip', task: 'Have a drink you enjoy without any screen. Notice its temperature, smell and taste.' },
      { title: 'நிதானமாகப் பருகுங்கள்', task: 'எந்தத் திரையும் இல்லாமல், உங்களுக்குப் பிடித்த ஒரு பானத்தை நிதானமாகப் பருகுங்கள். அதன் வெப்பம், மணம், சுவையைக் கவனியுங்கள்.' },
    ),
    card(
      { title: 'Speak kindly', task: 'Write one harsh thing you often tell yourself. Rewrite it the way you would say it to a good friend.' },
      { title: 'உங்களிடம் கனிவாகப் பேசுங்கள்', task: 'நீங்கள் அடிக்கடி உங்களுக்கே சொல்லிக்கொள்ளும் ஒரு கடுமையான வார்த்தையை எழுதுங்கள். ஒரு நல்ல நண்பரிடம் சொல்வது போல அதை மாற்றி எழுதுங்கள்.' },
    ),
    card(
      { title: 'Make some room', task: 'Look at what you have planned. Choose one thing that can wait, be shared or be politely declined.' },
      { title: 'கொஞ்சம் இடம் கொடுங்கள்', task: 'நீங்கள் திட்டமிட்டுள்ளவற்றைப் பாருங்கள். தள்ளிவைக்கக்கூடிய, பகிர்ந்துகொள்ளக்கூடிய அல்லது பணிவாக மறுக்கக்கூடிய ஒன்றைத் தேர்ந்தெடுங்கள்.' },
    ),
    card(
      { title: 'What calmed you', task: 'Write what helped you feel calmer this week. Choose one of those things and plan when you will do it again.' },
      { title: 'எது அமைதி தந்தது', task: 'இந்த வாரம் நீங்கள் அமைதியாக உணர எது உதவியது என்று எழுதுங்கள். அவற்றில் ஒன்றைத் தேர்ந்தெடுத்து, மீண்டும் எப்போது செய்வீர்கள் என்று திட்டமிடுங்கள்.' },
    ),
    card(
      { title: 'Feel your feet', task: 'Sit or stand comfortably. For 2 minutes, notice where your feet touch the floor. When your mind wanders, come back to that feeling.' },
      { title: 'பாதங்களை உணருங்கள்', task: 'வசதியாக அமருங்கள் அல்லது நில்லுங்கள். 2 நிமிடங்கள், உங்கள் பாதங்கள் தரையைத் தொடும் உணர்வைக் கவனியுங்கள். மனம் அலைந்தால், மீண்டும் அந்த உணர்வுக்கே திரும்புங்கள்.' },
    ),
    card(
      { title: 'Set a worry time', task: 'Choose a 10-minute slot, not close to bedtime, for your worries. Until then, note each worry briefly and return to what you were doing.' },
      { title: 'கவலைக்கு ஒரு நேரம்', task: 'உறங்கும் நேரத்திற்கு நெருக்கமில்லாத 10 நிமிடங்களை உங்கள் கவலைகளுக்கென ஒதுக்குங்கள். அதுவரை, ஒவ்வொரு கவலையையும் சுருக்கமாகக் குறித்து வைத்துவிட்டு, செய்துகொண்டிருந்த வேலைக்குத் திரும்புங்கள்.' },
    ),
    card(
      { title: 'One mindful task', task: 'Do one everyday task, such as washing dishes or folding clothes, while paying attention to each step.' },
      { title: 'முழுக் கவனத்துடன் ஒரு வேலை', task: 'பாத்திரம் கழுவுதல் அல்லது துணி மடித்தல் போன்ற ஒரு அன்றாட வேலையை, ஒவ்வொரு படியிலும் கவனம் வைத்துச் செய்யுங்கள்.' },
    ),
    card(
      { title: 'Listen closely', task: 'When it is safe to give it your full attention, listen to one calming song or sound. Notice how it changes from start to end.' },
      { title: 'கூர்ந்து கேளுங்கள்', task: 'முழுக் கவனம் செலுத்துவது பாதுகாப்பான நேரத்தில், அமைதி தரும் ஒரு பாடலையோ ஒலியையோ கேளுங்கள். தொடக்கத்திலிருந்து முடிவு வரை அது எப்படி மாறுகிறது என்று கவனியுங்கள்.' },
    ),
    card(
      { title: 'Say thank you', task: 'Tell someone one specific thing you appreciate about them, or write it down if you prefer not to send it.' },
      { title: 'நன்றி சொல்லுங்கள்', task: 'ஒருவரிடம் நீங்கள் மதிக்கும் ஒரு குறிப்பிட்ட விஷயத்தை அவரிடம் சொல்லுங்கள். அனுப்ப விரும்பவில்லை என்றால், அதை எழுதி வையுங்கள்.' },
    ),
    card(
      { title: 'A gentle evening', task: 'Plan the last 20 minutes before sleep with two quiet activities. Try them tonight.' },
      { title: 'மென்மையான மாலைப்பொழுது', task: 'உறங்குவதற்கு முந்தைய 20 நிமிடங்களுக்கு இரண்டு அமைதியான செயல்களைத் திட்டமிடுங்கள். இன்றிரவே அவற்றைச் செய்து பாருங்கள்.' },
    ),
    card(
      { title: 'Build your calm kit', task: 'List three things that have helped you feel calmer and one person you can talk to. Keep the list where you can find it.' },
      { title: 'உங்கள் அமைதிப் பெட்டகம்', task: 'நீங்கள் அமைதியாக உணர உதவிய மூன்று விஷயங்களையும், நீங்கள் பேசக்கூடிய ஒருவரின் பெயரையும் பட்டியலிடுங்கள். தேவைப்படும்போது எடுக்கக்கூடிய இடத்தில் அதை வையுங்கள்.' },
    ),
    card(
      { title: 'Spot early signs', task: 'Write the first signs you notice when stress builds, such as changes in your body, thoughts or actions.' },
      { title: 'ஆரம்ப அறிகுறிகளைக் கண்டறியுங்கள்', task: 'மன அழுத்தம் அதிகரிக்கும்போது முதலில் தோன்றும் அறிகுறிகளை எழுதுங்கள். அவை உடல், எண்ணங்கள் அல்லது செயல்களில் ஏற்படும் மாற்றங்களாக இருக்கலாம்.' },
    ),
    card(
      { title: 'Pause between tasks', task: 'Three times today, stop for one minute before moving to your next task. Notice how you are doing.' },
      { title: 'வேலைகளுக்கு இடையே ஒரு நிறுத்தம்', task: 'இன்று மூன்று முறை, அடுத்த வேலைக்குச் செல்லும் முன் ஒரு நிமிடம் நில்லுங்கள். நீங்கள் எப்படி உணர்கிறீர்கள் என்று கவனியுங்கள்.' },
    ),
    card(
      { title: 'Step into fresh air', task: 'If it is safe and possible, spend 10 minutes outdoors or beside an open window. Leave your phone alone.' },
      { title: 'காற்றோட்டமான இடத்தில்', task: 'பாதுகாப்பாகவும் சாத்தியமாகவும் இருந்தால், 10 நிமிடங்கள் வெளியிலோ திறந்த ஜன்னல் அருகிலோ இருங்கள். அப்போது தொலைபேசியைப் பயன்படுத்தாதீர்கள்.' },
    ),
    card(
      { title: 'Make time for joy', task: 'Spend 15 minutes on a healthy activity you enjoy, just for its own sake.' },
      { title: 'மகிழ்ச்சிக்கு நேரம்', task: 'உங்களுக்குப் பிடித்த ஓர் ஆரோக்கியமான செயலில், வேறு எந்த நோக்கமும் இல்லாமல் 15 நிமிடங்கள் ஈடுபடுங்கள்.' },
    ),
    card(
      { title: 'Good enough', task: 'Choose one low-risk task that does not need to be perfect. Do it well enough, then let it be finished.' },
      { title: 'இது போதும்', task: 'குறையற்றதாக இருக்கத் தேவையில்லாத, பெரிய பாதிப்பு இல்லாத ஒரு வேலையைத் தேர்ந்தெடுங்கள். போதுமான அளவு நன்றாகச் செய்து, அத்துடன் முடித்துவிடுங்கள்.' },
    ),
    card(
      { title: 'Make space for a feeling', task: 'Choose a mild feeling. For 2 minutes, name it and let it be there without trying to change it. Stop if it becomes too much.' },
      { title: 'உணர்வுக்கு இடம் கொடுங்கள்', task: 'ஒரு லேசான உணர்வைத் தேர்ந்தெடுங்கள். 2 நிமிடங்கள், அதற்குப் பெயரிட்டு, அதை மாற்ற முயலாமல் அப்படியே இருக்க விடுங்கள். தாங்க முடியாத அளவுக்குச் சென்றால் நிறுத்துங்கள்.' },
    ),
    card(
      { title: 'Plan time together', task: 'Arrange or suggest time with someone whose company helps you feel at ease.' },
      { title: 'ஒன்றாக நேரம் செலவிடுங்கள்', task: 'யாருடன் இருந்தால் நீங்கள் இயல்பாக உணர்கிறீர்களோ, அவருடன் நேரம் செலவிடத் திட்டமிடுங்கள் அல்லது அழைப்பு விடுங்கள்.' },
    ),
    card(
      { title: 'Plan for a hard day', task: 'Write a simple plan for a stressful day: one thing to pause, one calming action and one person to contact.' },
      { title: 'கடினமான நாளுக்கான திட்டம்', task: 'அழுத்தம் நிறைந்த நாளுக்கு ஒரு எளிய திட்டம் எழுதுங்கள்: தள்ளிவைக்க ஒரு விஷயம், அமைதி தரும் ஒரு செயல், தொடர்புகொள்ள ஒருவர்.' },
    ),
    card(
      { title: 'A note to yourself', task: 'Write yourself a short, kind note about what you tried during this journey and what you want to keep doing.' },
      { title: 'உங்களுக்கு ஒரு குறிப்பு', task: 'இந்தப் பயணத்தில் நீங்கள் முயன்றவற்றையும், தொடர்ந்து செய்ய விரும்புவதையும் பற்றி உங்களுக்கே ஒரு சிறிய, கனிவான குறிப்பு எழுதுங்கள்.' },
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
    card(
      { title: 'Set the stage', task: 'Prepare one thing now that will make your chosen habit easier to start next time.' },
      { title: 'முன்னேற்பாடு செய்யுங்கள்', task: 'அடுத்த முறை உங்கள் பழக்கத்தை எளிதாகத் தொடங்க உதவும் ஒன்றை இப்போதே தயார் செய்யுங்கள்.' },
    ),
    card(
      { title: 'Pick a time', task: 'Choose a realistic time and place for your habit. Write them down.' },
      { title: 'நேரத்தை முடிவு செய்யுங்கள்', task: 'உங்கள் பழக்கத்திற்கு நடைமுறைக்கு ஏற்ற ஒரு நேரத்தையும் இடத்தையும் தேர்ந்தெடுத்து எழுதி வையுங்கள்.' },
    ),
    card(
      { title: 'One screen-free routine', task: 'Choose a daily routine, such as getting ready for bed, and do it today without your phone.' },
      { title: 'தொலைபேசி இல்லாத ஒரு வழக்கம்', task: 'உறங்கத் தயாராவது போன்ற ஒரு தினசரி வழக்கத்தைத் தேர்ந்தெடுத்து, இன்று தொலைபேசி இல்லாமல் செய்யுங்கள்.' },
    ),
    card(
      { title: 'Move for five', task: 'Move for 5 minutes in a way that suits your body, such as walking or gentle stretching. Stop if it hurts.' },
      { title: 'ஐந்து நிமிட அசைவு', task: 'நடை அல்லது மென்மையான நீட்சிப் பயிற்சி போல, உங்கள் உடலுக்கு ஏற்ற வகையில் 5 நிமிடங்கள் அசையுங்கள். வலி ஏற்பட்டால் நிறுத்துங்கள்.' },
    ),
    card(
      { title: 'Make it visible', task: 'Draw 7 boxes on paper. Do your habit once, then tick the first box. Keep the paper where you will see it.' },
      { title: 'கண்ணில் படும்படி வையுங்கள்', task: 'ஒரு தாளில் 7 கட்டங்கள் வரையுங்கள். உங்கள் பழக்கத்தை ஒருமுறை செய்து, முதல் கட்டத்தில் குறியிடுங்கள். அந்தத் தாளைக் கண்ணில் படும் இடத்தில் வையுங்கள்.' },
    ),
    card(
      { title: 'Remove one step', task: 'Find one thing that makes your habit harder to do. Remove it or make it simpler, then do the habit once.' },
      { title: 'ஒரு தடையைக் குறையுங்கள்', task: 'உங்கள் பழக்கத்தைச் செய்வதைக் கடினமாக்கும் ஒன்றைக் கண்டறியுங்கள். அதை நீக்கியோ எளிமையாக்கியோ, பழக்கத்தை ஒருமுறை செய்யுங்கள்.' },
    ),
    card(
      { title: 'Notice your effort', task: 'Write what you kept up this week, even partly. Give yourself a small, healthy reward for the effort.' },
      { title: 'உங்கள் முயற்சியைப் பாராட்டுங்கள்', task: 'இந்த வாரம் நீங்கள் தொடர்ந்து செய்தவற்றை, ஓரளவுக்கே செய்திருந்தாலும், எழுதுங்கள். அந்த முயற்சிக்காக உங்களுக்கு ஒரு சிறிய, ஆரோக்கியமான பரிசு கொடுங்கள்.' },
    ),
    card(
      { title: 'Add one small step', task: 'Do your habit, then add one very small step that naturally follows it.' },
      { title: 'ஒரு சிறு படியைச் சேருங்கள்', task: 'உங்கள் பழக்கத்தைச் செய்த பிறகு, அதைத் தொடர்ந்து இயல்பாகச் செய்யக்கூடிய ஒரு மிகச் சிறிய செயலைச் சேருங்கள்.' },
    ),
    card(
      { title: 'Grow it gently', task: 'If your habit feels comfortable, do a little more of it today. If not, keep it the same size. Both count.' },
      { title: 'மெதுவாக வளர்க்கவும்', task: 'உங்கள் பழக்கம் எளிதாகத் தோன்றினால், இன்று அதைக் கொஞ்சம் கூடுதலாகச் செய்யுங்கள். இல்லையென்றால், அதே அளவில் செய்யுங்கள். இரண்டுமே முன்னேற்றம்தான்.' },
    ),
    card(
      { title: 'Busy day version', task: 'Write a version of your habit that takes 2 minutes or less, for days when you are short of time. Try it once.' },
      { title: 'நேரமில்லாத நாளுக்கான வடிவம்', task: 'நேரமில்லாத நாட்களுக்கு, 2 நிமிடங்களுக்குள் செய்யக்கூடிய ஒரு எளிய வடிவத்தை எழுதுங்கள். அதை ஒருமுறை செய்து பாருங்கள்.' },
    ),
    card(
      { title: 'Plan your restart', task: 'Missing a day can happen. Write the first small step you will take to begin again.' },
      { title: 'மீண்டும் தொடங்கும் திட்டம்', task: 'ஒரு நாள் தவறுவது இயல்பு. மீண்டும் தொடங்க நீங்கள் எடுக்கும் முதல் சிறிய படியை எழுதுங்கள்.' },
    ),
    card(
      { title: 'Remember your why', task: 'Write how this habit supports the kind of person you want to be. Then do its smallest version.' },
      { title: 'ஏன் என்பதை நினைவில் கொள்ளுங்கள்', task: 'நீங்கள் ஆக விரும்பும் நபராக மாற இந்தப் பழக்கம் எப்படி உதவுகிறது என்று எழுதுங்கள். பிறகு அதன் மிகச் சிறிய வடிவத்தைச் செய்யுங்கள்.' },
    ),
    card(
      { title: 'Solve one obstacle', task: 'Write what most often gets in the way of your habit. Think of two solutions and choose one to try.' },
      { title: 'ஒரு தடைக்குத் தீர்வு', task: 'உங்கள் பழக்கத்திற்கு அடிக்கடி தடையாக இருப்பதை எழுதுங்கள். இரண்டு தீர்வுகளை யோசித்து, முயன்று பார்க்க ஒன்றைத் தேர்ந்தெடுங்கள்.' },
    ),
    card(
      { title: 'Keep, change, drop', task: 'Look back at your habit practice. Write one thing to keep, one to change and one that you can drop.' },
      { title: 'தொடர், மாற்று, விடு', task: 'இதுவரை செய்த பழக்கப் பயிற்சியைத் திரும்பிப் பாருங்கள். தொடர வேண்டிய ஒன்று, மாற்ற வேண்டிய ஒன்று, விட்டுவிடக்கூடிய ஒன்று ஆகியவற்றை எழுதுங்கள்.' },
    ),
    card(
      { title: 'Name who you are becoming', task: 'Finish this sentence: "I am becoming someone who..." Then do one small action that fits it.' },
      { title: 'நீங்கள் யாராக மாறுகிறீர்கள்', task: '"நான் ___ செய்பவராக மாறி வருகிறேன்" என்ற வாக்கியத்தை நிரப்புங்கள். பிறகு அதற்குப் பொருந்தும் ஒரு சிறிய செயலைச் செய்யுங்கள்.' },
    ),
    card(
      { title: 'Protect the time', task: 'Choose what could interrupt your habit time. Make one practical plan to protect it.' },
      { title: 'பழக்க நேரத்தைப் பாதுகாக்கவும்', task: 'உங்கள் பழக்கத்திற்கான நேரத்தில் எது குறுக்கிடலாம் என்று கண்டறியுங்கள். அந்த நேரத்தைப் பாதுகாக்க நடைமுறைக்கு ஏற்ற ஒரு திட்டம் வகுங்கள்.' },
    ),
    card(
      { title: 'When routines change', task: 'Plan how you will do your habit on a day that is different, such as a holiday, a trip or a busy weekend.' },
      { title: 'வழக்கம் மாறும்போது', task: 'விடுமுறை, பயணம் அல்லது வேலை நிறைந்த வார இறுதி போன்ற வழக்கத்திற்கு மாறான நாளில், பழக்கத்தை எப்படிச் செய்வீர்கள் என்று திட்டமிடுங்கள்.' },
    ),
    card(
      { title: 'Make it enjoyable', task: 'Pair your habit with something healthy that you like, such as music or a pleasant spot, where it is safe to do so.' },
      { title: 'இனிமையாக்குங்கள்', task: 'பாதுகாப்பான வகையில், இசை அல்லது இனிமையான இடம் போன்ற உங்களுக்குப் பிடித்த ஓர் ஆரோக்கியமான விஷயத்தைப் பழக்கத்துடன் சேருங்கள்.' },
    ),
    card(
      { title: 'Find a habit buddy', task: 'Tell someone you trust about your habit, or ask them to join you. If you prefer privacy, write a check-in time for yourself.' },
      { title: 'ஒரு பழக்கத் துணை', task: 'நம்பகமான ஒருவரிடம் உங்கள் பழக்கத்தைப் பற்றிச் சொல்லுங்கள், அல்லது உங்களுடன் சேர அழையுங்கள். தனிப்பட்டதாக வைக்க விரும்பினால், உங்களை நீங்களே சரிபார்க்க ஒரு நேரத்தை எழுதுங்கள்.' },
    ),
    card(
      { title: 'Explain what works', task: 'In a few sentences, explain how you make your habit easier, as if you were helping a friend.' },
      { title: 'எது உதவுகிறது என்று விளக்குங்கள்', task: 'ஒரு நண்பருக்கு உதவுவது போல, உங்கள் பழக்கத்தை எப்படி எளிதாக்குகிறீர்கள் என்று சில வாக்கியங்களில் விளக்குங்கள்.' },
    ),
    card(
      { title: 'See your evidence', task: 'List times when you showed up for your habit, including small attempts and restarts.' },
      { title: 'உங்கள் முயற்சிக்கான சான்றுகள்', task: 'சிறிய முயற்சிகளும் மீண்டும் தொடங்கியவையும் உட்பட, உங்கள் பழக்கத்தைச் செய்ய முன்வந்த தருணங்களைப் பட்டியலிடுங்கள்.' },
    ),
    card(
      { title: 'Plan the next month', task: 'Choose one habit for the next 30 days. Write when, where and its smallest version.' },
      { title: 'அடுத்த மாதத்தைத் திட்டமிடுங்கள்', task: 'அடுத்த 30 நாட்களுக்கு ஒரு பழக்கத்தைத் தேர்ந்தெடுங்கள். எப்போது, எங்கே, அதன் மிகச் சிறிய வடிவம் எது என்று எழுதுங்கள்.' },
    ),
    card(
      { title: 'Celebrate and continue', task: 'Name one thing you are proud of trying. Enjoy a small, healthy reward, then choose your next first step.' },
      { title: 'கொண்டாடித் தொடருங்கள்', task: 'நீங்கள் முயன்றதில் பெருமைப்படும் ஒன்றைச் சொல்லுங்கள். ஒரு சிறிய, ஆரோக்கியமான பரிசை அனுபவித்து, அடுத்த முதல் படியைத் தேர்ந்தெடுங்கள்.' },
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
    card(
      { title: 'Rate the urge', task: 'The next time a mild urge appears, rate it from 0 to 10. Do something else for 5 minutes, then rate it again. If none appears, write how you will do this.' },
      { title: 'தூண்டுதலை மதிப்பிடுங்கள்', task: 'அடுத்த முறை லேசான தூண்டுதல் தோன்றும்போது, 0 முதல் 10 வரை அதன் தீவிரத்தை மதிப்பிடுங்கள். 5 நிமிடங்கள் வேறு ஒன்றைச் செய்துவிட்டு, மீண்டும் மதிப்பிடுங்கள். தோன்றவில்லை என்றால், இதை எப்படிச் செய்வீர்கள் என்று எழுதுங்கள்.' },
    ),
    card(
      { title: 'Check your needs', task: 'Ask yourself: am I hungry, angry, lonely or tired? Choose one healthy way to care for what you find.' },
      { title: 'உங்கள் தேவைகளைக் கவனியுங்கள்', task: 'பசி, கோபம், தனிமை, சோர்வு: இவற்றில் ஏதாவது இருக்கிறதா என்று உங்களையே கேளுங்கள். இருப்பதைச் சரிசெய்ய ஓர் ஆரோக்கியமான வழியைத் தேர்ந்தெடுங்கள்.' },
    ),
    card(
      { title: 'Watch the wave', task: 'Remember a mild urge. Describe how it started, grew and changed. You do not have to act on a feeling just because it is there.' },
      { title: 'அலையைக் கவனியுங்கள்', task: 'ஒரு லேசான தூண்டுதலை நினைத்துப் பாருங்கள். அது எப்படித் தொடங்கி, வளர்ந்து, மாறியது என்று விவரியுங்கள். ஓர் உணர்வு தோன்றுவதால் மட்டுமே அதன்படி செயல்பட வேண்டியதில்லை.' },
    ),
    card(
      { title: 'If-then plan', task: 'Think of your riskiest time or place. Complete this plan: "If I am ___, then I will ___."' },
      { title: 'முன்கூட்டிய திட்டம்', task: 'உங்களுக்கு மிகவும் சவாலான நேரத்தையோ இடத்தையோ நினையுங்கள். "நான் ___ இருக்கும்போது, ___ செய்வேன்" என்ற திட்டத்தை நிரப்புங்கள்.' },
    ),
    card(
      { title: 'Practise saying no', task: 'Write a short, clear sentence for turning down the habit. Say it aloud three times when you have privacy.' },
      { title: 'மறுக்கப் பழகுங்கள்', task: 'அந்தப் பழக்கத்தை மறுக்க ஒரு சிறிய, தெளிவான வாக்கியத்தை எழுதுங்கள். தனியாக இருக்கும்போது அதை மூன்று முறை சத்தமாகச் சொல்லுங்கள்.' },
    ),
    card(
      { title: 'Stay connected', task: 'Say hello to someone you trust. Share as much or as little about your goal as you feel comfortable with.' },
      { title: 'தொடர்பில் இருங்கள்', task: 'நீங்கள் நம்பும் ஒருவருக்கு வணக்கம் சொல்லுங்கள். உங்கள் இலக்கைப் பற்றி, உங்களுக்கு வசதியான அளவு மட்டும் பகிருங்கள்.' },
    ),
    card(
      { title: 'Count your wins', task: 'Write up to three moments when you paused, chose differently or tried again. Small ones count.' },
      { title: 'உங்கள் வெற்றிகளை எண்ணுங்கள்', task: 'நீங்கள் சற்று நிதானித்த, வேறு தேர்வைச் செய்த அல்லது மீண்டும் முயன்ற தருணங்களில் மூன்று வரை எழுதுங்கள். சிறியவையும் முக்கியம்.' },
    ),
    card(
      { title: 'Map the chain', task: 'For one past urge, write what happened before it, what you thought, what you did and what followed.' },
      { title: 'தொடர்ச்சியை வரையுங்கள்', task: 'முன்பு வந்த ஒரு தூண்டுதலை எடுத்துக்கொள்ளுங்கள். அதற்கு முன் என்ன நடந்தது, என்ன நினைத்தீர்கள், என்ன செய்தீர்கள், பிறகு என்ன ஆனது என்று எழுதுங்கள்.' },
    ),
    card(
      { title: 'Answer the excuse', task: 'Write one thought that talks you into the habit, such as "Just this once." Then write an honest, kind reply to it.' },
      { title: 'சாக்குக்குப் பதில் சொல்லுங்கள்', task: '"இந்த ஒருமுறை மட்டும்" போல, அந்தப் பழக்கத்தைச் செய்ய உங்களைச் சம்மதிக்க வைக்கும் ஒரு எண்ணத்தை எழுதுங்கள். பிறகு அதற்கு நேர்மையான, கனிவான பதிலை எழுதுங்கள்.' },
    ),
    card(
      { title: 'Fill the risky time', task: 'Choose a time when urges are more likely. Plan a specific healthy activity for it.' },
      { title: 'சவாலான நேரத்தை நிரப்புங்கள்', task: 'தூண்டுதல் அதிகம் வரக்கூடிய ஒரு நேரத்தைத் தேர்ந்தெடுங்கள். அந்த நேரத்திற்கென ஒரு குறிப்பிட்ட ஆரோக்கியமான செயலைத் திட்டமிடுங்கள்.' },
    ),
    card(
      { title: 'Make a reminder card', task: 'On a card or private note, write why you want to change and three things to do when an urge comes.' },
      { title: 'நினைவூட்டல் அட்டை', task: 'ஒரு அட்டையிலோ தனிப்பட்ட குறிப்பிலோ, நீங்கள் ஏன் மாற விரும்புகிறீர்கள் என்பதையும், தூண்டுதல் வரும்போது செய்ய வேண்டிய மூன்று விஷயங்களையும் எழுதுங்கள்.' },
    ),
    card(
      { title: 'Change the scene', task: 'Choose a safe place you can move to when an urge starts. Practise going there once and notice what you can do there.' },
      { title: 'இடத்தை மாற்றுங்கள்', task: 'தூண்டுதல் தொடங்கும்போது நீங்கள் செல்லக்கூடிய ஒரு பாதுகாப்பான இடத்தைத் தேர்ந்தெடுங்கள். ஒருமுறை அங்கே சென்று பழகி, அங்கே என்ன செய்யலாம் என்று கவனியுங்கள்.' },
    ),
    card(
      { title: 'Learn without blame', task: 'Think of a manageable difficult moment. Write what made it harder, what helped and what you will try next time. Stop if it feels overwhelming.' },
      { title: 'குறை சொல்லாமல் கற்றுக்கொள்ளுங்கள்', task: 'உங்களால் சமாளித்து நினைத்துப் பார்க்கக்கூடிய ஒரு கடினமான தருணத்தை எடுத்துக்கொள்ளுங்கள். எது அதைக் கடினமாக்கியது, எது உதவியது, அடுத்த முறை என்ன முயல்வீர்கள் என்று எழுதுங்கள். மனம் மிகவும் பாரமாக உணர்ந்தால் நிறுத்துங்கள்.' },
    ),
    card(
      { title: 'Know where to get help', task: 'Find a doctor, counsellor or trusted helpline in your area. Save the contact so it is ready if you need support.' },
      { title: 'உதவி எங்கே என்று அறியுங்கள்', task: 'உங்கள் பகுதியில் உள்ள ஒரு மருத்துவர், ஆலோசகர் அல்லது நம்பகமான உதவி எண்ணைக் கண்டறியுங்கள். ஆதரவு தேவைப்படும்போது பயன்படுத்த, அந்தத் தொடர்பு விவரத்தைச் சேமித்து வையுங்கள்.' },
    ),
    card(
      { title: 'Spot early warnings', task: 'Write early signs that an urge may be building, such as certain thoughts, moods or situations.' },
      { title: 'முன்னெச்சரிக்கை அறிகுறிகள்', task: 'தூண்டுதல் உருவாகக்கூடும் என்பதைக் காட்டும் ஆரம்ப அறிகுறிகளை எழுதுங்கள். அவை சில எண்ணங்கள், மனநிலைகள் அல்லது சூழ்நிலைகளாக இருக்கலாம்.' },
    ),
    card(
      { title: 'Care for the basics', task: 'Choose one thing that would support you today: rest, a meal, gentle movement or time with someone safe. Make a plan for it.' },
      { title: 'அடிப்படைத் தேவைகளைக் கவனியுங்கள்', task: 'ஓய்வு, உணவு, மென்மையான உடலசைவு அல்லது பாதுகாப்பான ஒருவருடன் நேரம்: இவற்றில் இன்று உங்களுக்கு உதவும் ஒன்றைத் தேர்ந்தெடுத்துத் திட்டமிடுங்கள்.' },
    ),
    card(
      { title: 'Prepare for a hard occasion', task: 'Think of an event that may make the habit tempting. Plan what you will say, what you will do and how you can leave safely.' },
      { title: 'சவாலான நிகழ்வுக்குத் தயாராகுங்கள்', task: 'அந்தப் பழக்கத்தின் மீது ஆசையைத் தூண்டக்கூடிய ஒரு நிகழ்வை நினையுங்கள். என்ன சொல்வீர்கள், என்ன செய்வீர்கள், அங்கிருந்து எப்படிப் பாதுகாப்பாக வெளியேறுவீர்கள் என்று திட்டமிடுங்கள்.' },
    ),
    card(
      { title: 'Discover something else', task: 'Try or plan one healthy activity that gives you enjoyment or a sense of progress without the old habit.' },
      { title: 'புதிய ஒன்றைக் கண்டறியுங்கள்', task: 'பழைய பழக்கம் இல்லாமலே மகிழ்ச்சி அல்லது முன்னேற்ற உணர்வைத் தரும் ஓர் ஆரோக்கியமான செயலை முயன்று பாருங்கள் அல்லது திட்டமிடுங்கள்.' },
    ),
    card(
      { title: 'Update your triggers', task: 'Write what you now know about when urges begin. Compare it with any earlier note and add one new response.' },
      { title: 'தூண்டும் காரணிகளைப் புதுப்பிக்கவும்', task: 'தூண்டுதல் எப்போது தொடங்குகிறது என்று இப்போது அறிந்ததை எழுதுங்கள். முன்பு எழுதிய குறிப்பு இருந்தால் ஒப்பிட்டு, புதிய ஒரு எதிர்ச்செயலைச் சேருங்கள்.' },
    ),
    card(
      { title: 'Update your support plan', task: 'Check your saved support contacts. Write who you will contact first and when you will reach out.' },
      { title: 'ஆதரவுத் திட்டத்தைப் புதுப்பிக்கவும்', task: 'சேமித்து வைத்துள்ள ஆதரவுத் தொடர்புகளைச் சரிபாருங்கள். முதலில் யாரைத் தொடர்புகொள்வீர்கள், எப்போது உதவி கேட்பீர்கள் என்று எழுதுங்கள்.' },
    ),
    card(
      { title: 'Plan after a slip', task: 'Write your steps after a slip: get to safety, contact support if needed and restart without blaming yourself. In an emergency, call your local emergency number at once.' },
      { title: 'தவறிய பிறகான திட்டம்', task: 'தவறிவிட்டால் எடுக்க வேண்டிய படிகளை எழுதுங்கள்: பாதுகாப்பான நிலைக்குச் செல்லுங்கள்; தேவைப்பட்டால் உதவி பெறுங்கள்; உங்களைக் குறை சொல்லாமல் மீண்டும் தொடங்குங்கள். அவசரநிலையில், உடனே உங்கள் பகுதியின் அவசர எண்ணை அழையுங்கள்.' },
    ),
    card(
      { title: 'Return to your reason', task: 'Write why change matters to you now. Compare it with what you thought when you started, if you wrote it down.' },
      { title: 'உங்கள் காரணத்திற்குத் திரும்புங்கள்', task: 'மாற்றம் ஏன் இப்போது உங்களுக்கு முக்கியம் என்று எழுதுங்கள். தொடக்கத்தில் எழுதி வைத்திருந்தால், அதனுடன் ஒப்பிடுங்கள்.' },
    ),
    card(
      { title: 'Your next chapter', task: 'Write your plan from here: what has helped, who can support you and your next small step. It is fine to ask for more help.' },
      { title: 'உங்கள் அடுத்த அத்தியாயம்', task: 'இனி வரும் காலத்திற்கான திட்டத்தை எழுதுங்கள்: எது உதவியது, யார் ஆதரவு தர முடியும், உங்கள் அடுத்த சிறிய படி எது. கூடுதல் உதவி கேட்பது முற்றிலும் சரியானதே.' },
    ),
  ],
};

/** `day` is the program day, 1-30. */
export function cardForDay(goal: Goal, day: number): ChallengeCard {
  return CARDS[goal][day - 1];
}
