# Egyptian Arabic Studio Audio Pack (Maji 3D Guide)

Web browsers handle Arabic Text-to-Speech differently:
- **Microsoft Edge** natively provides Neural Egyptian voices (`Microsoft Salma Online (Natural) - Arabic (Egypt)` & `Microsoft Shakir Online (Natural) - Arabic (Egypt)`).
- **Google Chrome on Windows** only exposes Windows' legacy offline SAPI voice (`Microsoft Hoda`), which sounds robotic.

To make **every visitor on Chrome, Safari, iOS, and Android** hear studio-quality 100% Egyptian male & female voices:

1. Generate or record the clips using an official neural Egyptian TTS (e.g. Azure Speech `ar-EG-ShakirNeural` for male & `ar-EG-SalmaNeural` for female, ElevenLabs, etc.) using the exact Egyptian scripts in `assets/js/guide-3d.js`.
2. Save the MP3 files into:
   - `assets/audio/male/`
   - `assets/audio/female/`
   with these filenames:
   - `welcome.mp3`
   - `story.mp3`
   - `what-he-does.mp3`
   - `arsenal.mp3`
   - `scorecard.mp3`
   - `insights.mp3`
   - `connect.mp3`
   - `help-intro.mp3`
   - `help-ai.mp3`
   - `help-mobile.mp3`
   - `help-web.mp3`
   - `help-cv.mp3`
   - `help-contact.mp3`
   - `sample.mp3`
   - `finish.mp3`
3. Open `assets/audio/voices-manifest.js` and change `enabled: false` to `enabled: true`.
