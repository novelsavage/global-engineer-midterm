(function (global) {
  'use strict';

  var url = new URL(global.location.href);
  var isEnglish = url.searchParams.get('lang') === 'en';

  function t(japanese, english) {
    return isEnglish ? english : japanese;
  }

  global.DeckLanguage = { t: t };

  var switchUrl = new URL(url);
  switchUrl.searchParams.set('lang', t('en', 'ja'));
  var language = document.getElementById('btn-language');
  language.addEventListener('click', function () {
    switchUrl.hash = global.location.hash;
    global.location.assign(switchUrl.href);
  });
  language.setAttribute('aria-label', t('英語に切り替える', 'Switch to Japanese'));
  language.title = language.getAttribute('aria-label');
  language.querySelector(t('[lang="ja"]', '[lang="en"]')).classList.add('is-current');

  if (!isEnglish) return;
  document.documentElement.lang = 'en';
  document.title = '“My Context” Includes You';
  document.querySelector('meta[name="description"]').content = 'Personal AI, wearables, and bystander consent';

  var titles = {
    'btn-prev': 'Previous slide (←)',
    'btn-counter': 'Open slide overview (O)',
    'btn-next': 'Next slide (→ / Space)',
    'btn-notes': 'Speaker notes and sources (N)',
    'btn-overview': 'Slide overview (O)',
    'btn-fs': 'Toggle fullscreen (F)',
    'btn-drawer-close': 'Close (Esc)',
    'btn-overview-close': 'Close (Esc)'
  };
  Object.keys(titles).forEach(function (id) {
    var element = document.getElementById(id);
    element.title = titles[id];
    if (element.hasAttribute('aria-label')) element.setAttribute('aria-label', titles[id]);
  });
  document.getElementById('notes-drawer').setAttribute('aria-label', 'Speaker notes and sources');
  document.getElementById('overview').setAttribute('aria-label', 'Slide overview');
  document.getElementById('drawer-frame-title').textContent = 'Speaker notes';
  document.getElementById('btn-notes').firstChild.nodeValue = 'Notes ';
  document.getElementById('btn-overview').firstChild.nodeValue = 'Overview ';
  document.getElementById('btn-fs').firstChild.nodeValue = 'Fullscreen ';
  document.querySelector('[data-tab="note"]').textContent = 'This slide';
  document.querySelector('[data-tab="script"]').textContent = 'Opening script';
  document.querySelector('[data-tab="sources"]').textContent = 'Sources';
  document.querySelector('.overview-hint').replaceChildren('Click a slide · Press Esc to close');

  var data = global.DECK_DATA;
  if (!data) return;

  var opening = data.openingScript;
  opening[2].en = opening[2].en.split('\n').slice(0, -1).join('\n') +
    '\nNow let’s look at what happens when we add the next three layers.';
  opening.forEach(function (item) { delete item.ja; });

  var scripts = [
    opening[0].en,
    opening[1].en,
    opening[2].en,
    'To make my agents more useful, I connect my email, calendar, Slack, and other services. Each connection feels like a small decision. Together they give the agents a detailed picture of my life, including conversations and plans I share with other people.',
    'The same idea extends beyond my screen. An audio recorder can capture conversations, and camera glasses can capture what I see. The dotted cards show devices I have not connected here. The point is to imagine what happens when those feeds reach the same personal AI.',
    'The only person who clicked Allow was me. My classmates, friends, people on the train, and people at the next table never got that choice. Pause here and ask the audience to pick one person on the outside of the graph.',
    'Compare the two sides. We tend to treat permission as a decision by one person about their own data. What changes when one person’s permission also opens up data about everyone around them?',
    'Who gets to set the rules? Who can stop a recording or stop it from being used? Compare how the United States, the European Union, and Japan answer those questions.',
    'Start with Plaud’s terms as an example of a company making the user responsible for consent. Then point out the difference between federal and state rules. California illustrates how the rules can change across states, and Illinois illustrates separate limits on voiceprints. Use the cited sources for the details.',
    'Hamburg’s review of Ray-Ban Meta glasses asks what lawful basis the wearer has and how others would know they are being recorded. Explain the household exemption and why public use and cloud processing raise questions about its limits. The checklist covers ways to notify people beyond a small LED.',
    'Japan’s APPI chiefly addresses businesses. Private use can still raise civil privacy disputes. A shutter sound is a familiar signal, but a person whose messages are scanned in the background gets no equivalent signal.',
    'Compare legal limits, responsibility, and the setting that produced each approach. Ask where a bystander can actually find out what happened and object. That is the shared gap this class is examining.',
    'Recognize what personal AI can do for accessibility and reducing daily effort. Then ask what people lose when they cannot chat or think aloud without being recorded. Propose designing for the people caught up in the system as well as for the people using it.',
    'Set aside 15 minutes for the workshop. For each case, ask everyone to choose Okay, Conditional, or No. When someone votes Conditional, ask them to name the condition that would change their answer.',
    'Walk through the three hypothetical cases in order: email scanning, camera glasses on public transit and campus, and private recording on a date. Record the votes and ask participants on different sides to explain their reasoning. Point listeners to the vote totals as you move to the next case.',
    'Look at the class results and ask whether anyone moved their line during the discussion. Then ask for one concrete design change that would help someone who never chose to use the device or service.',
    'Return to the title. My personal AI can collect parts of other people’s lives, too. For the final exhibition, explore how visitors could experience both the convenience for the user and the lack of control for the bystander.'
  ];
  data.notes = data.notes.map(function (note, index) {
    return { frame: note.frame, time: note.time, script: scripts[index] };
  });

  data.meta.boundaryNote = 'The presentation distinguishes source-based claims from the presenter’s interpretation and the hypothetical workshop scenarios. It offers no legal advice and includes no real private messages or identifying data about third parties.';

  var summaries = [
    'Hamburg’s final review of the Ray-Ban Meta glasses discusses the household exemption, responsibilities for processing, and the limits of LED notices.',
    'Hamburg’s checklist covers notice, consent and withdrawal, face blurring, deletion, and when to switch the glasses off.',
    'OpenAI’s announcement describes dots, an always-on agent that connects to other apps and supports proactive research.',
    'Meta’s Connect announcement introduces Muse and the Muse Charm wearable.',
    'Plaud describes its handling of recordings and voiceprints. Its terms place responsibility for notices, consent, and local recording laws on the user.',
    'A guide to U.S. recording law, including California’s consent requirements and the differences between federal and state rules.',
    'Japan’s Personal Information Protection Commission explains the scope and application of the APPI.',
    'The slides use Moriumi Maeda’s own GitHub profile image.'
  ];
  data.sources.forEach(function (source, index) { source.summary = summaries[index]; });
  data.sources[6].org = 'Personal Information Protection Commission (PPC)';
  data.sources[6].title = 'APPI Guidelines (General Rules) and FAQ';
  data.sources[7].title = 'Presenter profile image credit';
})(window);
