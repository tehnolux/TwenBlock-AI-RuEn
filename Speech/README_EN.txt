ASRPRO • Russian voice commands and replies
TwenBlock AI 0.2.12 • RU/EN 4.6 • Standard mode

Use this guide to teach a compatible ASRPRO board a Russian wake phrase
and up to ten spoken commands. You can also prepare Russian audio replies.

The phrase editor stores a training plan. The board learns each phrase
from your voice. Changing the interface language or saving a JSON file
does not train the board. This workflow supports individual commands,
without free-form dictation or on-board synthesis of arbitrary Russian text.

1. OPEN THE PHRASE EDITOR

1. Install the language pack using README_EN.txt at the root of the ZIP.
   Keep the Speech folder together in a writable location. Work on a copy
   of your project and keep a backup of your own phrase lists.
2. Select ASRPRO in standard mode. Open example 1.18 or add the speech
   self-learning block from Speech recognition. If prompted about replacing
   model files, choose “Keep current files” to preserve your existing model.
3. Press Ctrl+Alt+R or right-click the self-learning block in the workspace
   and choose “Russian speech…”.
4. If the editor does not open or cannot save, open the following file
   in Microsoft Edge from your TwenBlock installation folder.

   app\dist\asrpro\speech-ru.html

   In the extracted full package, the path starts with RU_EN\app\.

2. PREPARE THE COMMAND LIST

Each row has an ID, a spoken phrase and an optional reply. The sample
in Speech\phrases.json starts with these entries.

   ID 10300   Привет, помощник    Hello, assistant     Wake phrase
   ID 10302   Включи свет         Turn on the light    Command 1
   ID 10303   Выключи свет        Turn off the light   Command 2

Use 10300 for the wake phrase and 10302–10311 for commands in training
order. Skip 10301. Keep the IDs unchanged when editing the sample.
Do not paste Cyrillic text into the Chinese recognition model.

The standalone editor uses Russian controls.

   Сохранить список JSON    Save the list as phrases.json
   Открыть список           Open a saved list
   Копировать JSON          Copy the JSON text
   ▶                        Preview a reply
   Назад / Далее            Previous / Next training step

Save a separate JSON file for each project. Projects in the same browser
profile may share a local draft. Open your saved list before continuing.

3. CONNECT COMMANDS TO ACTIONS

1. In TwenBlock, add an action for each recognition ID you plan to use.
   For a first test, use the built-in LED example. Assign 10302 to turn
   the LED on and 10303 to turn it off.
2. Generate the model. If you want Russian audio replies, complete section 4
   now, before building and uploading.
3. If you do not need custom audio, select “Build and upload” and continue
   with section 5.

4. PREPARE RUSSIAN AUDIO REPLIES (OPTIONAL)

1. Make a working copy of the Speech folder. Replace the sample phrases.json
   in that copy with your saved list. Keep MakeVoice.cmd and MakeVoice.ps1
   together beside it.
2. Run MakeVoice.cmd. At the Russian prompt, enter the path to the model’s
   voice\mp3 folder. Depending on your installation, look under either

   asrpro\voice\mp3
   app\asrpro\voice\mp3

3. The script uses a Russian Windows voice available to Windows PowerShell
   through System.Speech. The browser preview may use a different voice.
   If no suitable voice is installed or scripts are disabled, record your
   own WAV files using the format below.
4. Open the new WAV_<timestamp> folder next to the script. Listen to the
   files before installing them. The script leaves the model files intact.

   Audio format       PCM WAV, 16 kHz, mono, 16-bit
   Source example     [10302]light.mp3
   Output example     [10302]light.wav

   The script reads the reply field. It skips blank replies and requires
   exactly one MP3 whose name begins with the ID in square brackets.
   If your model uses different IDs, listen to the original recordings
   and match them manually. For each recording, keep the full original
   base name and change only the extension to .wav. Training prompts
   have separate IDs and are not replaced automatically.

5. Back up the model’s voice and wav folders. Copy only the WAV files
   you have checked into asrpro\wav. Check for unrelated replacements.
6. If the vendor utility 一键换语音.bat is present in the asrpro folder,
   run it and review its report. If it is missing, do not overwrite the
   MP3 files manually. You can proceed with the original replies.
7. Select “Build and upload” without generating the model again.
   Regenerating the model later may require repeating the audio replacement.

5. TRAIN THE BOARD

Work in a quiet room. Speak in your own voice and wait for each prompt.
The service commands below are in Mandarin. The buttons at the bottom of
the editor can play them if a Chinese speech voice is available.

1. Wake the board with its existing phrase. The example may use
   天问五幺 (tiān wèn wǔ yāo). Use the phrase configured in your model.
2. Say 学习唤醒词 (xué xí huàn xǐng cí) to teach the wake phrase.
   When prompted, say “Привет, помощник” and repeat it as requested.
3. After confirmation, wake the board again. Say 学习命令词
   (xué xí mìng lìng cí) to teach the commands.
4. Speak and repeat each phrase in ID order, starting with 10302.
   Wait for confirmation before moving to the next command.
5. Say 退出学习 (tuì chū xué xí) to finish training.

6. CHECK THE RESULT

Wake the board and try each command. Confirm the expected action and
audio reply separately. If the wrong action runs, compare the training
order with the ID handlers in your project. If you change a spoken
phrase, retrain the board. Recognition depends on pronunciation and
firmware. The original commands may remain active.
