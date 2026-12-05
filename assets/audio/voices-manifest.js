'use strict';

/**
 * Optional Studio MP3 Voice Pack Manifest for Maji 3D Guide
 * ---------------------------------------------------------
 * Because Google Chrome on Windows does not expose Microsoft's Neural
 * Egyptian voices (Salma / Shakir) via Web Speech API, you can drop
 * studio-quality MP3 clips (e.g., generated with ar-EG-SalmaNeural and
 * ar-EG-ShakirNeural or recorded natively) into:
 *   assets/audio/male/*.mp3
 *   assets/audio/female/*.mp3
 * and set `enabled: true` below so ALL browsers play natural human Egyptian audio!
 */
window.MAJI_VOICE_FILES = {
  enabled: false,
  basePath: './assets/audio',
  clips: {
    welcome: 'welcome.mp3',
    story: 'story.mp3',
    what_he_does: 'what-he-does.mp3',
    arsenal: 'arsenal.mp3',
    scorecard: 'scorecard.mp3',
    insights: 'insights.mp3',
    connect: 'connect.mp3',
    help_intro: 'help-intro.mp3',
    help_ai: 'help-ai.mp3',
    help_mobile: 'help-mobile.mp3',
    help_web: 'help-web.mp3',
    help_cv: 'help-cv.mp3',
    help_contact: 'help-contact.mp3',
    gender_sample: 'sample.mp3',
    finish: 'finish.mp3'
  }
};
