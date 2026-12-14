export const settingsEn = {
  'settings.title': 'Settings',
  'settings.sectionsAria': 'Settings sections',

  // Section titles
  'settings.section.appearance': 'Appearance',
  'settings.section.editor': 'Editor',
  'settings.section.dateTime': 'Date & time',
  'settings.section.templates': 'Note templates',
  'settings.section.allNotes': 'All notes',
  'settings.section.search': 'Search',
  'settings.section.aiProviders': 'AI providers',
  'settings.section.audioMemos': 'Audio memos',
  'settings.section.aiChat': 'AI chat',
  'settings.section.aiPrompts': 'AI prompts',
  'settings.section.agents': 'Agents',
  'settings.section.integrations': 'Integrations',
  'settings.section.sync': 'Sync',
  'settings.section.accounts': 'Accounts',
  'settings.section.import': 'Import',
  'settings.section.about': 'About',
  'settings.section.destructive': 'Danger zone',

  // Appearance & Language
  'settings.theme.legend': 'Theme',
  'settings.theme.description': 'System follows your OS appearance.',
  'settings.theme.system': 'System',
  'settings.theme.light': 'Light',
  'settings.theme.dark': 'Dark',
  'settings.language.legend': 'Language',
  'settings.language.description': 'Display language for menus, settings, and dates.',
  'settings.language.system': 'System',
  'settings.language.en': 'English',
  'settings.language.zhCN': '简体中文',

  // Editor
  'settings.editor.markdownSyntax.legend': 'Markdown syntax',
  'settings.editor.markdownSyntax.description':
    'How literal markdown characters (**, `, etc.) are displayed while editing.',
  'settings.editor.markdownSyntax.hide': 'Hide',
  'settings.editor.markdownSyntax.hideDesc': 'Always hidden',
  'settings.editor.markdownSyntax.hybrid': 'Hybrid',
  'settings.editor.markdownSyntax.hybridDesc': 'Only around the cursor',
  'settings.editor.markdownSyntax.show': 'Show',
  'settings.editor.markdownSyntax.showDesc': 'Always visible',
  'settings.editor.textSize.legend': 'Text size',
  'settings.editor.textSize.description': 'The reading size of the note editor.',
  'settings.editor.textSize.small': 'Small',
  'settings.editor.textSize.smallDesc': 'Compact',
  'settings.editor.textSize.medium': 'Medium',
  'settings.editor.textSize.mediumDesc': 'Default',
  'settings.editor.textSize.large': 'Large',
  'settings.editor.textSize.largeDesc': 'Comfortable',
  'settings.editor.fullWidth.legend': 'Full-width notes',
  'settings.editor.fullWidth.description':
    'Stretch note text across the window with a small edge margin.',
  'settings.editor.spellCheck.legend': 'Spell check',
  'settings.editor.spellCheck.description': 'Underline misspelled words while you type.',
  'settings.editor.defaultBullet.legend': 'Start with a bullet',
  'settings.editor.defaultBullet.description':
    'New and empty notes open with a single bullet point, ready to type.',
  'settings.editor.bulletAfterHeading.legend': 'Bullet after a heading',
  'settings.editor.bulletAfterHeading.description':
    'Pressing Return at the end of a heading starts a new bullet.',
  'settings.editor.smoothCaret.legend': 'Smooth caret animation',
  'settings.editor.smoothCaret.description': 'Animate the text cursor as it moves while editing.',
  'settings.editor.selectionAiButton.legend': 'AI button on selection',
  'settings.editor.selectionAiButton.description':
    'Show the AI button next to selected text when an AI provider is configured. {binding} still opens the AI menu.',
  'settings.shortcuts.legend': 'Keyboard shortcuts',
  'settings.shortcuts.description': 'Show every app and editor shortcut.',
  'settings.shortcuts.showAll': 'Show all',

  // Date & time
  'settings.dateTime.dateFormat.legend': 'Date format',
  'settings.dateTime.dateFormat.description':
    'The style for dates shown throughout Reflect, including daily note titles.',
  'settings.dateTime.weekStart.legend': 'Start week on',
  'settings.dateTime.weekStart.description': 'The first day shown in calendars.',
  'settings.dateTime.weekStart.sunday': 'Sunday',
  'settings.dateTime.weekStart.monday': 'Monday',
  'settings.dateTime.weekStart.saturday': 'Saturday',
  'settings.dateTime.timeFormat.legend': 'Time format',
  'settings.dateTime.timeFormat.description':
    'How times are shown throughout Reflect — 8:22pm or 20:22.',
  'settings.dateTime.timeFormat.12h': '12-hour',
  'settings.dateTime.timeFormat.24h': '24-hour',

  // Templates
  'settings.templates.legend': 'Note templates',
  'settings.templates.description':
    "Markdown files in your graph's templates/ folder, inserted from the {binding} palette.",
  'settings.templates.new': 'New template',
  'settings.templates.renameTitle': 'Rename template',
  'settings.templates.renameDesc': 'Renames the template and its file.',
  'settings.templates.nameLabel': 'Template name',
  'settings.templates.deleteTitle': 'Delete template?',
  'settings.templates.deleteDesc': '“{title}” moves to the trash and can be recovered from there.',
  'settings.templates.renameAria': 'Rename {title}',
  'settings.templates.deleteAria': 'Delete {title}',

  // All notes filter tags
  'settings.allNotes.legend': 'Filter tags',
  'settings.allNotes.description':
    'Tags pinned as one-click filters at the top of the All Notes screen.',
  'settings.allNotes.empty':
    'No pinned tags — the screen shows only the All tab and the Custom menu.',
  'settings.allNotes.removeAria': 'Remove {tag}',
  'settings.allNotes.addAria': 'Add filter tag',
  'settings.allNotes.addPlaceholder': 'Add a tag (e.g. book)',
  'settings.allNotes.invalidTag':
    '"{tag}" can\'t be a tag — tags start with a letter and use letters, numbers, /, _ or -.',

  // Search
  'settings.search.semantic.legend': 'Semantic search',
  'settings.search.semantic.description':
    'Find notes by meaning, not just keywords. A 330 MB model will be downloaded to this device.',
  'settings.search.semantic.cellularTitle': 'Download over cellular?',
  'settings.search.semantic.cellularMessage': 'Semantic search downloads a 330 MB model',
  'settings.search.semantic.unsupported': 'Semantic search is not available on this device.',
  'settings.search.semantic.enable': 'Enable semantic search',
  'settings.search.semantic.loadError': 'Couldn’t load the model: {message}',
  'settings.search.semantic.downloadNow': 'Download Now',
  'settings.search.semantic.progressAria': 'Semantic search progress',
  'settings.search.semantic.waiting': 'Waiting for Wi-Fi',
  'settings.search.semantic.downloading': 'Downloading {percent}%',
  'settings.search.semantic.indexing': 'Indexing {done} of {total} notes',
  'settings.search.semantic.ready': 'Ready',
  'settings.search.semantic.failed': 'Failed',
  'settings.search.semantic.preparing': 'Preparing',
  'settings.search.ocr.legend': 'OCR assets',
  'settings.search.ocr.description':
    'Make text in images and PDFs searchable. Private notes are skipped.',
  'settings.search.ocr.autoToggle': 'OCR new assets automatically',
  'settings.search.ocr.scanExisting': 'Scan existing files',
  'settings.search.ocr.scanning': 'Scanning…',
  'settings.search.ocr.needProvider': 'Add an AI provider to enable this.',
  'settings.search.ocr.confirmTitle': 'Scan existing files?',
  'settings.search.ocr.confirmDesc':
    'Images and PDFs in non-private notes will be sent to your AI provider so their text can appear in search. Assets that already have OCR are skipped.',
  'settings.search.rebuild.legend': 'Rebuild index',
  'settings.search.rebuild.description':
    'Reflect keeps a local index of your notes to power search and links. If results ever look stale or incomplete, rebuild it — your notes are never changed.',
  'settings.search.rebuild.action': 'Rebuild index',
  'settings.search.rebuild.pending': 'Rebuilding…',

  // AI Providers & ChatGPT
  'settings.ai.empty':
    'No AI providers yet. Use your ChatGPT plan, or add a provider API key. Calls go directly to the provider.',
  'settings.ai.chatgpt.title': 'Use your ChatGPT plan',
  'settings.ai.chatgpt.subtitle':
    'Sign in with ChatGPT to use your plan for AI features. No API key needed.',
  'settings.ai.chatgpt.continue': 'Continue with ChatGPT',
  'settings.ai.chatgpt.usingPlan': '{account} · Using your ChatGPT plan · ',
  'settings.ai.chatgpt.manageUsage': 'Manage usage',
  'settings.ai.chatgpt.defaultModelAria': 'Default model for ChatGPT',
  'settings.ai.chatgpt.actionsAria': 'ChatGPT actions',
  'settings.ai.chatgpt.refreshModels': 'Refresh models',
  'settings.ai.chatgpt.connectedTitle': 'You’re using your ChatGPT plan',
  'settings.ai.chatgpt.connectedDesc':
    'AI chat, writing help, and descriptions in Reflect now count toward your ChatGPT usage. You can set a limit for Reflect in ChatGPT.',
  'settings.ai.chatgpt.connectDesc':
    'Continue in your browser. Reflect will use your ChatGPT plan for AI features. Notes marked private are never sent.',
  'settings.ai.chatgpt.waiting': 'Waiting for ChatGPT…',
  'settings.ai.chatgpt.browserDidntOpen': 'Browser didn’t open?',
  'settings.ai.chatgpt.openAgain': 'Open again',
  'settings.ai.chatgpt.status.reauthRequired':
    'Signed out of ChatGPT. Reconnect to keep using your plan.',
  'settings.ai.chatgpt.status.planDisabled': 'Plan use is off for Reflect.',
  'settings.ai.chatgpt.status.notEligible': 'This ChatGPT account can’t use its plan in Reflect.',
  'settings.ai.chatgpt.status.usageLimit': 'You’ve reached your ChatGPT usage limit for Reflect.',
  'settings.ai.chatgpt.action.reconnect': 'Reconnect',
  'settings.ai.chatgpt.action.turnOnPlan': 'Turn on plan use',
  'settings.ai.addProvider': 'Add provider',
  'settings.ai.addDialogTitle': 'Add AI provider',
  'settings.ai.addDialogDesc': 'The API key is stored in your OS keychain, never in your graph.',
  'settings.ai.providerLabel': 'Provider',
  'settings.ai.defaultModelLabel': 'Default model',
  'settings.ai.defaultModelFor': 'Default model for {provider}',
  'settings.ai.enterModelId': 'Enter a model id.',
  'settings.ai.endpointBaseUrl': 'Endpoint base URL',
  'settings.ai.enterBaseUrl': 'Enter an http(s) endpoint URL.',
  'settings.ai.plainHttpWarning':
    'This endpoint uses plain http, so the API key and note content are visible to the network in transit.',
  'settings.ai.apiKey': 'API key',
  'settings.ai.apiKeyOptional': 'API key (optional)',
  'settings.ai.enterApiKey': 'Enter an API key.',
  'settings.ai.noApiKey': 'No API key',
  'settings.ai.useAsDefault': 'Use as the default provider',
  'settings.ai.makeDefault': 'Make default',
  'settings.ai.removeAria': 'Remove {name}',
  'settings.ai.unverifiedWarning':
    "Couldn't reach {provider} to verify the key. Submit again to save it unverified.",
  'settings.ai.saveAnyway': 'Save anyway',
  'settings.ai.modelSearchPlaceholder': 'Search or type a model name…',
  'settings.ai.modelUseCustomPrefix': 'Press ',
  'settings.ai.modelUseCustomKey': 'Enter',
  'settings.ai.modelUseCustomSuffix': ' to use “{value}”',

  // Audio memos
  'settings.audio.format.legend': 'Transcription auto-format',
  'settings.audio.format.description':
    'Use AI to add punctuation, paragraphs, and light Markdown while preserving the original meaning.',
  'settings.audio.prompt.legend': 'Transcription helper text',
  'settings.audio.prompt.description':
    'Context sent to your transcription provider with every audio memo, such as names it tends to misspell.',
  'settings.audio.prompt.placeholder': 'This transcription mentions the following names:',
  'settings.audio.failed.legend': 'Failed transcriptions',
  'settings.audio.failed.description':
    'Audio memos that could not be transcribed. The recordings are kept.',
  'settings.audio.failed.autoRetry': 'Retrying automatically',
  'settings.audio.failed.retryAria': 'Retry {title}',

  // AI chat & AI prompts
  'settings.chat.systemPrompt.legend': 'System prompt',
  'settings.chat.systemPrompt.description':
    'Additional instructions sent with every AI chat. Reflect’s note-search, citation, and privacy rules still apply.',
  'settings.chat.systemPrompt.placeholder':
    'Be concise. Challenge my assumptions and ask clarifying questions.',
  'settings.prompts.empty':
    'No saved prompts. Select text in a note and press {binding} to run the built-in prompts; prompts you save here appear after them.',
  'settings.prompts.add': 'Add prompt',
  'settings.prompts.editTitle': 'Edit prompt',
  'settings.prompts.dialogDesc':
    'The prompt runs on the text you select in a note. Use {placeholder} where the selection should appear.',
  'settings.prompts.labelField': 'Label',
  'settings.prompts.labelPlaceholder': 'Translate to French',
  'settings.prompts.bodyField': 'Prompt',
  'settings.prompts.bodyPlaceholder': 'Translate the following text to French.\n\n{{selectedText}}',
  'settings.prompts.resultField': 'Result',
  'settings.prompts.mode.replace': 'Replaces the selection',
  'settings.prompts.mode.append': 'Inserted below the selection',
  'settings.prompts.editAria': 'Edit {label}',
  'settings.prompts.removeAria': 'Remove {label}',

  // Textarea limit warning
  'settings.textarea.overLimit':
    '{overBy} characters over the {maxLength}-character limit. The extra text is dropped when saved.',

  // Agents
  'settings.agents.legend': 'Agent skill',
  'settings.agents.description':
    'Teach Claude Code and other agents to read “{name}” with the reflect CLI.',
  'settings.agents.graphChanged': 'The graph changed before the agent skill write ran',
  'settings.agents.conflict':
    'A file Reflect doesn’t manage already exists there. Move it aside to install.',
  'settings.agents.installed': 'Installed',
  'settings.agents.updateSkill': 'Update skill',
  'settings.agents.installSkill': 'Install skill',

  // Integrations
  'settings.integrations.contacts.legend': 'Contacts',
  'settings.integrations.contacts.description':
    "Suggest a contact's email and phone when a note's title matches their name.",
  'settings.integrations.contacts.deniedPrefix': 'Reflect doesn’t have contacts access. ',
  'settings.integrations.contacts.deniedLink': 'Open System Settings',
  'settings.integrations.contacts.deniedSuffix': ' to allow it, then return here.',
  'settings.integrations.contacts.promptPrefix': 'Reflect hasn’t asked for contacts access yet. ',
  'settings.integrations.contacts.promptLink': 'Allow contacts access',
  'settings.integrations.calendar.legend': 'Calendar events',
  'settings.integrations.calendar.description':
    "Show the day's meetings from Apple Calendar beside the daily note.",
  'settings.integrations.calendar.notDetermined':
    'Reflect needs permission to read your calendars.',
  'settings.integrations.calendar.denied':
    'Reflect can’t read your calendars. Allow it under Privacy & Security → Calendars.',
  'settings.integrations.calendar.grant': 'Grant access',
  'settings.integrations.calendar.openSettings': 'Open System Settings',
  'settings.integrations.calendar.noneFound':
    'No calendars found. Add accounts in System Settings → Internet Accounts.',
  'settings.integrations.calendar.selectedCount': '{enabled}/{total} calendars selected',
  'settings.integrations.calendar.chooseButton': 'Choose calendars…',
  'settings.integrations.calendar.chooseTitle': 'Choose calendars',
  'settings.integrations.calendar.chooseDesc':
    'Select the calendars Reflect shows beside your daily note.',

  // Sync & GitHub & iCloud
  'settings.sync.icloud.legend': 'iCloud Drive',
  'settings.sync.icloud.descHosted':
    'This graph lives in iCloud Drive. Edits sync to your other devices, and the app merges concurrent edits where possible.',
  'settings.sync.icloud.descAvailable':
    'Copy this graph into iCloud Drive to sync it with your other devices.',
  'settings.sync.icloud.descUnavailable':
    'iCloud Drive isn’t reachable from this app — sign in to iCloud, or use a build with iCloud enabled.',
  'settings.sync.icloud.pendingOne': '1 note is still downloading from iCloud.',
  'settings.sync.icloud.pendingMany': '{count} notes are still downloading from iCloud.',
  'settings.sync.icloud.stallTitle': 'Keep notes on this Mac',
  'settings.sync.icloud.stallBody':
    'Some notes have been waiting to download from iCloud. To keep every note on this Mac, Control-click the graph folder in Finder and choose Keep Downloaded.',
  'settings.sync.icloud.stallConfirm': 'I’ve Set This Up',
  'settings.sync.icloud.revealFinder': 'Reveal Graph in Finder',
  'settings.sync.icloud.moveButton': 'Move graph to iCloud…',
  'settings.sync.icloud.moveTitle': 'Move this graph to iCloud Drive?',
  'settings.sync.icloud.moveDesc':
    'Your notes are copied into iCloud Drive and the graph reopens there. The current folder stays on disk, untouched, as a recovery copy.',
  'settings.sync.icloud.moveDescGitExtra':
    ' GitHub sync is disconnected from the recovery copy; you can reconnect GitHub sync after the iCloud graph opens.',
  'settings.sync.icloud.moving': 'Moving…',
  'settings.sync.icloud.moveAction': 'Move to iCloud',

  'settings.sync.git.legend': 'Git repository',
  'settings.sync.git.descSecondary':
    'Syncs this graph’s history to the repository five minutes after iCloud and your edits go quiet.',
  'settings.sync.git.descPrimary':
    'Syncs this graph with your other devices and keeps its history.',
  'settings.sync.git.descHosted':
    'This graph syncs through iCloud Drive. A repository adds a history that updates after five quiet minutes.',
  'settings.sync.git.descDisconnected':
    'Sync this graph with your other devices through a Git repository, and keep its history.',
  'settings.sync.git.checking': 'Checking the repository…',
  'settings.sync.git.connectButton': 'Connect a repository…',
  'settings.sync.git.signInNeeded': 'Sign-in needed',
  'settings.sync.git.addSignIn': 'Add sign-in…',
  'settings.sync.git.updateSignIn': 'Update sign-in…',
  'settings.sync.git.stopTitle': 'This graph stops syncing; its history and your sign-ins stay',
  'settings.sync.git.stopSyncing': 'Stop syncing',
  'settings.sync.git.upToDate': 'Up to date',
  'settings.sync.git.syncsInPrefix': 'Syncs in ',
  'settings.sync.git.syncing': 'Syncing…',
  'settings.sync.git.authFailedGithub':
    'Sync failed: GitHub rejected the sign-in. Sign in again under Accounts.',
  'settings.sync.git.syncFailed': 'Sync failed: {message}',
  'settings.sync.git.saveHistoryTitle':
    'Saves the history now; the repository updates after five quiet minutes',
  'settings.sync.git.syncNow': 'Sync now',
  'settings.sync.git.saveHistoryNow': 'Save history now',
  'settings.sync.git.openOnGithub': 'Open on GitHub',
  'settings.sync.git.openBrowserError': 'Couldn’t open the browser — visit {url} yourself.',

  'settings.sync.repo.title': 'Connect a repository',
  'settings.sync.repo.question': 'Where is the repository?',
  'settings.sync.repo.github': 'GitHub',
  'settings.sync.repo.githubConnectedDesc': 'Create a repository or pick one of yours.',
  'settings.sync.repo.githubDisconnectedDesc':
    'Sign in, then create a repository or pick one of yours.',
  'settings.sync.repo.other': 'Other host',
  'settings.sync.repo.otherDesc': 'Any HTTPS Git repository.',

  'settings.sync.host.otherTitle': 'Other host',
  'settings.sync.host.updateTitle': 'Update sign-in',
  'settings.sync.host.addressLabel': 'Repository address',
  'settings.sync.host.usernameLabel': 'Username',
  'settings.sync.host.tokenLabel': 'Access token or password',
  'settings.sync.host.enterHttps': 'Enter the repository’s https address.',
  'settings.sync.host.isGithub': 'This is a GitHub repository: go back and choose GitHub.',
  'settings.sync.host.isSsh':
    'This is an SSH address; the form takes https. Add it with git and Reflect picks it up.',
  'settings.sync.host.plainHttp':
    'Reflect does not send sign-ins over plain http. Use the https address.',

  'settings.sync.github.title': 'Connect GitHub',
  'settings.sync.github.step.repo': 'Sync this graph through a private GitHub repository.',
  'settings.sync.github.step.auth': 'Sign in so Reflect can sync with it.',
  'settings.sync.github.step.finish': 'Connecting your repository…',
  'settings.sync.github.step.connected': 'Connected.',
  'settings.sync.github.createNew': 'Create a new private repository',
  'settings.sync.github.newNameAria': 'New repository name',
  'settings.sync.github.useExisting': 'Use an existing repository',
  'settings.sync.github.existingAria': 'Existing repository',
  'settings.sync.github.signedInAs': 'Signed in as ',
  'settings.sync.github.publicAlertTitle': '{owner}/{name} is public.',
  'settings.sync.github.publicAlertBody':
    ' Anyone on the internet can read everything in this graph, including notes marked private.',
  'settings.sync.github.chooseAnother': 'Choose another repo',
  'settings.sync.github.syncPublic': 'Sync with a public repo',
  'settings.sync.github.changeRepo': 'Change repository',
  'settings.sync.github.createGuidePrefix': 'Create ',
  'settings.sync.github.createGuideSuffix':
    ' on GitHub. Reflect will connect it as soon as it exists.',
  'settings.sync.github.createOnGithub': 'Create on GitHub…',
  'settings.sync.github.waitingRepo': 'Waiting for the repository…',
  'settings.sync.github.appHintPrefix': 'If it doesn’t connect, ',
  'settings.sync.github.appHintLink': 'grant the Reflect app access',
  'settings.sync.github.appHintSuffix': ' to just this repository.',
  'settings.sync.github.patHint':
    'If it doesn’t connect, add it to your token’s repository access.',
  'settings.sync.github.grantAccessPrefix': 'Give Reflect access to ',
  'settings.sync.github.grantAccessSuffix': ' so it can sync here.',
  'settings.sync.github.grantAccessBtn': 'Grant access on GitHub…',
  'settings.sync.github.onlySelectPrefix': 'On GitHub, choose ',
  'settings.sync.github.onlySelectStrong': 'Only select repositories',
  'settings.sync.github.onlySelectSuffix': ' — Reflect only needs this one.',
  'settings.sync.github.waitingAccess': 'Waiting for access…',

  // Accounts / GitHub auth
  'settings.accounts.github.legend': 'GitHub',
  'settings.accounts.github.descConnected':
    'Signed in. Used for GitHub repositories and for sharing notes as gists.',
  'settings.accounts.github.descDisconnected':
    'Sign in to connect a GitHub repository or to share notes as gists.',
  'settings.accounts.github.signInButton': 'Sign in to GitHub…',
  'settings.accounts.github.signInTitle': 'Sign in to GitHub',
  'settings.accounts.github.signOutButton': 'Sign out of GitHub…',
  'settings.accounts.github.signOutTooltip': 'Removes the GitHub token from this machine',
  'settings.accounts.github.signOutTitle': 'Sign out of GitHub?',
  'settings.accounts.github.signOutDesc':
    'This removes the GitHub token from this machine. Every graph that syncs with a GitHub repository stops until you sign in again, and notes can no longer be shared as gists.',
  'settings.accounts.github.tokenRejected': 'GitHub rejected that token — check it and try again.',
  'settings.accounts.github.pasteTokenFirst': 'Paste a token first.',
  'settings.accounts.github.usePatInstead': 'Use a personal access token instead',
  'settings.accounts.github.signInInstead': 'Sign in with GitHub instead',
  'settings.accounts.github.patLabel': 'Personal access token',
  'settings.accounts.github.checking': 'Checking…',
  'settings.accounts.github.saveToken': 'Save token',
  'settings.accounts.github.patHelpPrefix': 'Paste a fine-grained personal access token with ',
  'settings.accounts.github.patHelpContents': 'Contents',
  'settings.accounts.github.patHelpAccessTo': ' read/write access to ',
  'settings.accounts.github.patHelpRepoNamed': 'the {repoName} repository',
  'settings.accounts.github.patHelpRepoGeneric': 'your repository',
  'settings.accounts.github.patHelpSuffix':
    ' (GitHub → Settings → Developer settings → Fine-grained tokens). It is stored in your OS keychain, never in your graph.',
  'settings.accounts.github.codeCopied': 'Code copied — paste it on the GitHub page:',
  'settings.accounts.github.codePrompt': 'GitHub will ask for this one-time code:',
  'settings.accounts.github.openGithub': 'Open GitHub',
  'settings.accounts.github.copyAndOpen': 'Copy code and open GitHub',
  'settings.accounts.github.copyFailed':
    'Couldn’t copy automatically — select the code above and copy it first.',
  'settings.accounts.github.openFailed': 'Couldn’t open the browser — visit {uri} yourself.',

  // Import
  'settings.import.legend': 'Reflect Classic',
  'settings.import.description':
    'Choose the .zip export from Reflect Classic. Its notes and attachments are added to this graph; nothing already here is replaced.',
  'settings.import.pickerTitle': 'Import Reflect Classic export',
  'settings.import.zipFilter': 'Zip archives',
  'settings.import.button': 'Import zip...',
  'settings.import.pending': 'Importing...',

  // About
  'settings.about.version': 'Version {version}',
  'settings.about.autoInstallUpdates': 'Install updates automatically',
  'settings.about.checkUpdates': 'Check for updates',
  'settings.about.checkingUpdates': 'Checking…',
  'settings.about.downloadingUpdates': 'Downloading…',
  'settings.about.restartToUpdate': 'Restart to update',
  'settings.about.upToDate': 'You’re up to date.',
  'settings.about.updateAvailable': 'Version {version} is available.',
  'settings.about.updateDownloading': 'Downloading version {version}…',
  'settings.about.updateDownloadingPct': 'Downloading version {version}… {percent}%',
  'settings.about.updateReady': 'Version {version} is installed.',
  'settings.about.licenses': 'Open Source Licenses',
  'settings.about.logs': 'Logs',
  'settings.about.logsDesc': 'Send these files to support when you report a problem.',
  'settings.about.revealFinder': 'Reveal in Finder',
  'settings.about.showFolder': 'Show in Folder',
  'settings.about.debug': 'Debug',
  'settings.about.triggerError': 'Trigger test error',
  'settings.about.perfHud': 'Performance HUD',
  'settings.about.perfHudDesc': 'Show frame rate and gesture timings in the corner.',

  // Destructive
  'settings.destructive.thisGraph': 'this graph',
  'settings.destructive.forgetLegend': 'Saved graph',
  'settings.destructive.forgetDesc': 'Forget this graph. Files stay on disk.',
  'settings.destructive.forgetButton': 'Forget graph',
  'settings.destructive.forgetTitle': 'Forget graph?',
  'settings.destructive.forgetDialogPrefix': 'Remove ',
  'settings.destructive.forgetDialogSuffix': ' from saved graphs. Files stay on disk.',
  'settings.destructive.forgetting': 'Forgetting…',
  'settings.destructive.deleteLegend': 'Delete graph',
  'settings.destructive.deleteDesc':
    'Move the entire selected folder and everything inside it to Trash.',
  'settings.destructive.deleteButton': 'Delete graph',
  'settings.destructive.deleteTitle': 'Delete graph?',
  'settings.destructive.deleteDialogBeforeRoot': 'Move the entire selected folder ',
  'settings.destructive.deleteDialogBeforeName': ' and everything inside it to Trash. Type ',
  'settings.destructive.deleteDialogAfterName': ' to confirm.',
  'settings.destructive.graphNameAria': 'Graph name',
} as const

export const settingsZhCN: Record<keyof typeof settingsEn, string> = {
  'settings.title': '设置',
  'settings.sectionsAria': '设置分区',

  // Section titles
  'settings.section.appearance': '外观',
  'settings.section.editor': '编辑器',
  'settings.section.dateTime': '日期与时间',
  'settings.section.templates': '笔记模板',
  'settings.section.allNotes': '全部笔记',
  'settings.section.search': '搜索',
  'settings.section.aiProviders': 'AI 服务商',
  'settings.section.audioMemos': '语音备忘',
  'settings.section.aiChat': 'AI 对话',
  'settings.section.aiPrompts': 'AI 提示词',
  'settings.section.agents': '外部 Agent',
  'settings.section.integrations': '系统集成',
  'settings.section.sync': '同步',
  'settings.section.accounts': '账号',
  'settings.section.import': '导入',
  'settings.section.about': '关于',
  'settings.section.destructive': '危险操作',

  // Appearance & Language
  'settings.theme.legend': '主题',
  'settings.theme.description': '选择“跟随系统”将自动适配当前系统外观。',
  'settings.theme.system': '跟随系统',
  'settings.theme.light': '浅色',
  'settings.theme.dark': '深色',
  'settings.language.legend': '语言',
  'settings.language.description': '设置菜单、界面与日期的显示语言。',
  'settings.language.system': '跟随系统',
  'settings.language.en': 'English',
  'settings.language.zhCN': '简体中文',

  // Editor
  'settings.editor.markdownSyntax.legend': 'Markdown 语法符号',
  'settings.editor.markdownSyntax.description':
    '控制编辑时如何显示原始 Markdown 标记（如 **、` 等）。',
  'settings.editor.markdownSyntax.hide': '隐藏',
  'settings.editor.markdownSyntax.hideDesc': '始终隐藏',
  'settings.editor.markdownSyntax.hybrid': '智能',
  'settings.editor.markdownSyntax.hybridDesc': '仅在光标处显示',
  'settings.editor.markdownSyntax.show': '显示',
  'settings.editor.markdownSyntax.showDesc': '始终显示',
  'settings.editor.textSize.legend': '字体大小',
  'settings.editor.textSize.description': '调整笔记编辑器的阅读字号。',
  'settings.editor.textSize.small': '小',
  'settings.editor.textSize.smallDesc': '紧凑',
  'settings.editor.textSize.medium': '中',
  'settings.editor.textSize.mediumDesc': '适中',
  'settings.editor.textSize.large': '大',
  'settings.editor.textSize.largeDesc': '舒适',
  'settings.editor.fullWidth.legend': '全宽显示笔记',
  'settings.editor.fullWidth.description': '让正文铺满窗口宽度，仅保留少量边距。',
  'settings.editor.spellCheck.legend': '拼写检查',
  'settings.editor.spellCheck.description': '输入时以下划线标出拼写有误的单词。',
  'settings.editor.defaultBullet.legend': '以列表项开头',
  'settings.editor.defaultBullet.description':
    '新建或打开空白笔记时自动带一个空列表项，直接即可输入。',
  'settings.editor.bulletAfterHeading.legend': '标题后自动换行列表',
  'settings.editor.bulletAfterHeading.description':
    '在标题末尾按回车键时，自动开始一条新的列表项。',
  'settings.editor.smoothCaret.legend': '平滑光标动画',
  'settings.editor.smoothCaret.description': '移动输入光标时启用平滑过渡动画。',
  'settings.editor.selectionAiButton.legend': '划词显示 AI 按钮',
  'settings.editor.selectionAiButton.description':
    '配置 AI 服务商后，在选中文字旁显示浮动 AI 按钮。你仍可随时按 {binding} 打开 AI 菜单。',
  'settings.shortcuts.legend': '快捷键',
  'settings.shortcuts.description': '查看应用与编辑器的全部快捷键。',
  'settings.shortcuts.showAll': '查看全部',

  // Date & time
  'settings.dateTime.dateFormat.legend': '日期格式',
  'settings.dateTime.dateFormat.description':
    '设置 Reflect 中所有日期（含每日笔记标题）的显示样式。',
  'settings.dateTime.weekStart.legend': '每周起始日',
  'settings.dateTime.weekStart.description': '日历视图每周第一天显示的星期。',
  'settings.dateTime.weekStart.sunday': '周日',
  'settings.dateTime.weekStart.monday': '周一',
  'settings.dateTime.weekStart.saturday': '周六',
  'settings.dateTime.timeFormat.legend': '时间格式',
  'settings.dateTime.timeFormat.description':
    '设置 Reflect 中时间的显示方式（如 下午8:22 或 20:22）。',
  'settings.dateTime.timeFormat.12h': '12 小时制',
  'settings.dateTime.timeFormat.24h': '24 小时制',

  // Templates
  'settings.templates.legend': '笔记模板',
  'settings.templates.description':
    '保存在笔记库 templates/ 文件夹中的 Markdown 文件，可通过 {binding} 搜索面板插入。',
  'settings.templates.new': '新建模板',
  'settings.templates.renameTitle': '重命名模板',
  'settings.templates.renameDesc': '同时修改模板标题与对应的文件名。',
  'settings.templates.nameLabel': '模板名称',
  'settings.templates.deleteTitle': '删除模板？',
  'settings.templates.deleteDesc': '“{title}”将被移至系统废纸篓，需要时可从废纸篓恢复。',
  'settings.templates.renameAria': '重命名 {title}',
  'settings.templates.deleteAria': '删除 {title}',

  // All notes filter tags
  'settings.allNotes.legend': '置顶筛选标签',
  'settings.allNotes.description': '固定在“全部笔记”页面顶部的快捷标签筛选页签。',
  'settings.allNotes.empty': '暂无置顶标签 —— 页面将只显示“全部”和“自定义”筛选菜单。',
  'settings.allNotes.removeAria': '移除 {tag}',
  'settings.allNotes.addAria': '添加筛选标签',
  'settings.allNotes.addPlaceholder': '输入标签名（如 book）',
  'settings.allNotes.invalidTag':
    '“{tag}”不是有效标签 —— 标签须以字母开头，只能包含字母、数字、/、_ 或 -。',

  // Search
  'settings.search.semantic.legend': '语义搜索',
  'settings.search.semantic.description':
    '按语义而非仅按关键词查找笔记。启用后需下载约 330 MB 的本地模型。',
  'settings.search.semantic.cellularTitle': '使用移动网络下载？',
  'settings.search.semantic.cellularMessage': '启用语义搜索需要下载约 330 MB 模型',
  'settings.search.semantic.unsupported': '当前设备不支持语义搜索。',
  'settings.search.semantic.enable': '启用语义搜索',
  'settings.search.semantic.loadError': '模型加载失败：{message}',
  'settings.search.semantic.downloadNow': '立即下载',
  'settings.search.semantic.progressAria': '语义搜索进度',
  'settings.search.semantic.waiting': '等待连接 Wi-Fi',
  'settings.search.semantic.downloading': '正在下载 {percent}%',
  'settings.search.semantic.indexing': '正在索引 {done} / {total} 篇笔记',
  'settings.search.semantic.ready': '已就绪',
  'settings.search.semantic.failed': '失败',
  'settings.search.semantic.preparing': '准备中',
  'settings.search.ocr.legend': '图片与 PDF 文字识别 (OCR)',
  'settings.search.ocr.description': '让图片和 PDF 中的文字可被搜索。私密笔记会自动跳过。',
  'settings.search.ocr.autoToggle': '自动识别新增附件',
  'settings.search.ocr.scanExisting': '扫描已有附件',
  'settings.search.ocr.scanning': '扫描中…',
  'settings.search.ocr.needProvider': '请先添加一个 AI 服务商以启用此功能。',
  'settings.search.ocr.confirmTitle': '扫描已有附件？',
  'settings.search.ocr.confirmDesc':
    '非私密笔记中的图片和 PDF 将发送给你的 AI 服务商提取文字，以便支持全文搜索。已识别过的附件会自动跳过。',
  'settings.search.rebuild.legend': '重建索引',
  'settings.search.rebuild.description':
    'Reflect 会在本地维护索引以支持搜索和双向链接。如果搜索结果缺失或过期，可点击重建——不会改动你的笔记文件。',
  'settings.search.rebuild.action': '重建索引',
  'settings.search.rebuild.pending': '正在重建…',

  // AI Providers & ChatGPT
  'settings.ai.empty':
    '尚未配置 AI 服务商。可直接登录你的 ChatGPT 账号，或添加各平台 API 密钥；所有请求均直连服务商。',
  'settings.ai.chatgpt.title': '使用你的 ChatGPT 套餐',
  'settings.ai.chatgpt.subtitle': '登录 ChatGPT 账号即可直接使用 AI 功能，无需 API 密钥。',
  'settings.ai.chatgpt.continue': '使用 ChatGPT 登录',
  'settings.ai.chatgpt.usingPlan': '{account} · 使用 ChatGPT 套餐 · ',
  'settings.ai.chatgpt.manageUsage': '管理用量',
  'settings.ai.chatgpt.defaultModelAria': 'ChatGPT 默认模型',
  'settings.ai.chatgpt.actionsAria': 'ChatGPT 操作',
  'settings.ai.chatgpt.refreshModels': '刷新模型列表',
  'settings.ai.chatgpt.connectedTitle': '已连接你的 ChatGPT 套餐',
  'settings.ai.chatgpt.connectedDesc':
    'Reflect 中的 AI 对话、写作辅助与附件描述将计入你的 ChatGPT 用量。你可在 ChatGPT 设置中为 Reflect 设定用量上限。',
  'settings.ai.chatgpt.connectDesc':
    '将在浏览器中完成登录。Reflect 会使用你的 ChatGPT 套餐提供 AI 功能，标为私密的笔记绝不会上传。',
  'settings.ai.chatgpt.waiting': '正在等待 ChatGPT 授权…',
  'settings.ai.chatgpt.browserDidntOpen': '浏览器没有自动打开？',
  'settings.ai.chatgpt.openAgain': '重新打开',
  'settings.ai.chatgpt.status.reauthRequired': 'ChatGPT 登录已失效，请重新连接以继续使用。',
  'settings.ai.chatgpt.status.planDisabled': '当前账号未开启 Reflect 套餐授权。',
  'settings.ai.chatgpt.status.notEligible': '此 ChatGPT 账号暂不支持在 Reflect 中使用套餐。',
  'settings.ai.chatgpt.status.usageLimit': '已达到你在 ChatGPT 中为 Reflect 设置的用量上限。',
  'settings.ai.chatgpt.action.reconnect': '重新连接',
  'settings.ai.chatgpt.action.turnOnPlan': '开启套餐使用权限',
  'settings.ai.addProvider': '添加服务商',
  'settings.ai.addDialogTitle': '添加 AI 服务商',
  'settings.ai.addDialogDesc': 'API 密钥仅保存在系统钥匙串中，绝不会写入笔记库。',
  'settings.ai.providerLabel': '服务商',
  'settings.ai.defaultModelLabel': '默认模型',
  'settings.ai.defaultModelFor': '{provider} 默认模型',
  'settings.ai.enterModelId': '请输入模型 ID。',
  'settings.ai.endpointBaseUrl': '接口地址 (Base URL)',
  'settings.ai.enterBaseUrl': '请输入有效的 http(s) 接口地址。',
  'settings.ai.plainHttpWarning':
    '此地址使用明文 HTTP，传输过程中 API 密钥和笔记内容可能被网络窃听。',
  'settings.ai.apiKey': 'API 密钥',
  'settings.ai.apiKeyOptional': 'API 密钥（可选）',
  'settings.ai.enterApiKey': '请输入 API 密钥。',
  'settings.ai.noApiKey': '无需 API 密钥',
  'settings.ai.useAsDefault': '设为默认服务商',
  'settings.ai.makeDefault': '设为默认',
  'settings.ai.removeAria': '移除 {name}',
  'settings.ai.unverifiedWarning': '暂时无法连接 {provider} 验证密钥。再次提交可跳过验证直接保存。',
  'settings.ai.saveAnyway': '仍然保存',
  'settings.ai.modelSearchPlaceholder': '搜索或输入自定义模型名称…',
  'settings.ai.modelUseCustomPrefix': '按 ',
  'settings.ai.modelUseCustomKey': 'Enter',
  'settings.ai.modelUseCustomSuffix': ' 使用“{value}”',

  // Audio memos
  'settings.audio.format.legend': '语音转写自动排版',
  'settings.audio.format.description':
    '保留原意的同时，自动用 AI 补充标点、划分段落并整理为简洁的 Markdown。',
  'settings.audio.prompt.legend': '转写辅助提示词',
  'settings.audio.prompt.description':
    '每次转写语音备忘时一并发送的背景信息，例如容易听错的人名或专业术语。',
  'settings.audio.prompt.placeholder': '这段录音提到了以下名称：',
  'settings.audio.failed.legend': '转写失败的录音',
  'settings.audio.failed.description': '以下语音备忘转写失败，原始录音文件已完整保留。',
  'settings.audio.failed.autoRetry': '将自动重试',
  'settings.audio.failed.retryAria': '重试转写 {title}',

  // AI chat & AI prompts
  'settings.chat.systemPrompt.legend': '系统提示词',
  'settings.chat.systemPrompt.description':
    '附加到每次 AI 对话中的自定义指令。Reflect 内置的笔记检索、引用与隐私规则依然生效。',
  'settings.chat.systemPrompt.placeholder': '回答尽量简明扼要；必要时挑战我的假设并追问细节。',
  'settings.prompts.empty':
    '暂无自定义提示词。在笔记中选中文字后按 {binding} 即可调用内置提示词；你在这里保存的提示词会显示在其后。',
  'settings.prompts.add': '添加提示词',
  'settings.prompts.editTitle': '编辑提示词',
  'settings.prompts.dialogDesc':
    '该提示词将作用于你在笔记中选中的文字。使用 {placeholder} 占位符表示选中内容。',
  'settings.prompts.labelField': '名称',
  'settings.prompts.labelPlaceholder': '翻译成英文',
  'settings.prompts.bodyField': '提示词内容',
  'settings.prompts.bodyPlaceholder': '将以下内容翻译成自然流畅的英文。\n\n{{selectedText}}',
  'settings.prompts.resultField': '输出方式',
  'settings.prompts.mode.replace': '替换选中文字',
  'settings.prompts.mode.append': '插入到选中文字下方',
  'settings.prompts.editAria': '编辑 {label}',
  'settings.prompts.removeAria': '删除 {label}',

  // Textarea limit warning
  'settings.textarea.overLimit':
    '已超出 {maxLength} 字符上限 {overBy} 个字符，保存时将自动截断超出部分。',

  // Agents
  'settings.agents.legend': 'Agent 技能',
  'settings.agents.description':
    '让 Claude Code 等编码 Agent 学会通过 reflect 命令行工具读取“{name}”。',
  'settings.agents.graphChanged': '写入 Agent 技能前笔记库已切换',
  'settings.agents.conflict': '目标位置已存在非 Reflect 管理的文件，请先移走后再安装。',
  'settings.agents.installed': '已安装',
  'settings.agents.updateSkill': '更新技能',
  'settings.agents.installSkill': '安装技能',

  // Integrations
  'settings.integrations.contacts.legend': '通讯录',
  'settings.integrations.contacts.description':
    '当笔记标题与联系人姓名匹配时，提示添加对方的邮箱与电话。',
  'settings.integrations.contacts.deniedPrefix': 'Reflect 没有通讯录访问权限。请先',
  'settings.integrations.contacts.deniedLink': '打开系统设置',
  'settings.integrations.contacts.deniedSuffix': '允许访问，再返回此处。',
  'settings.integrations.contacts.promptPrefix': 'Reflect 尚未请求通讯录访问权限。',
  'settings.integrations.contacts.promptLink': '允许访问通讯录',
  'settings.integrations.calendar.legend': '日历日程',
  'settings.integrations.calendar.description': '在每日笔记旁显示 Apple 日历中的当天会议与日程。',
  'settings.integrations.calendar.notDetermined': 'Reflect 需要授权才能读取你的日历日程。',
  'settings.integrations.calendar.denied':
    'Reflect 无法读取日历。请在“系统设置 → 隐私与安全性 → 日历”中允许访问。',
  'settings.integrations.calendar.grant': '授予权限',
  'settings.integrations.calendar.openSettings': '打开系统设置',
  'settings.integrations.calendar.noneFound':
    '未找到可用日历。请在“系统设置 → 互联网账户”中添加日历账号。',
  'settings.integrations.calendar.selectedCount': '已选择 {enabled} / {total} 个日历',
  'settings.integrations.calendar.chooseButton': '选择日历…',
  'settings.integrations.calendar.chooseTitle': '选择日历',
  'settings.integrations.calendar.chooseDesc': '选择要在每日笔记旁显示的日历。',

  // Sync & GitHub & iCloud
  'settings.sync.icloud.legend': 'iCloud 云盘',
  'settings.sync.icloud.descHosted':
    '此笔记库存储在 iCloud 云盘中。更改会自动同步到其他设备，并在可能时自动合并并发编辑。',
  'settings.sync.icloud.descAvailable': '将此笔记库复制到 iCloud 云盘，以便在多台设备间同步。',
  'settings.sync.icloud.descUnavailable':
    '当前无法访问 iCloud 云盘 —— 请先登录 iCloud，或使用支持 iCloud 的版本。',
  'settings.sync.icloud.pendingOne': '还有 1 篇笔记正在从 iCloud 下载。',
  'settings.sync.icloud.pendingMany': '还有 {count} 篇笔记正在从 iCloud 下载。',
  'settings.sync.icloud.stallTitle': '在本地保留全部笔记',
  'settings.sync.icloud.stallBody':
    '部分笔记长时间等待从 iCloud 下载。为避免离线无法打开，请在访达中右键点击该笔记库文件夹并选择“保持下载”。',
  'settings.sync.icloud.stallConfirm': '我已设置',
  'settings.sync.icloud.revealFinder': '在访达中显示',
  'settings.sync.icloud.moveButton': '迁移笔记库到 iCloud…',
  'settings.sync.icloud.moveTitle': '将此笔记库迁移到 iCloud 云盘？',
  'settings.sync.icloud.moveDesc':
    '笔记会被复制到 iCloud 云盘并在新位置重新打开。原文件夹会完整保留在磁盘上作为备份。',
  'settings.sync.icloud.moveDescGitExtra':
    ' 原文件夹的 GitHub 同步会被断开；打开 iCloud 笔记库后可重新绑定。',
  'settings.sync.icloud.moving': '迁移中…',
  'settings.sync.icloud.moveAction': '迁移到 iCloud',

  'settings.sync.git.legend': 'Git 仓库',
  'settings.sync.git.descSecondary':
    '在 iCloud 同步与编辑暂停五分钟后，自动将历史记录同步到远程仓库。',
  'settings.sync.git.descPrimary': '通过 Git 仓库跨设备同步此笔记库，并保留完整修改历史。',
  'settings.sync.git.descHosted':
    '此笔记库通过 iCloud 云盘同步。连接仓库可在静默五分钟后自动备份历史版本。',
  'settings.sync.git.descDisconnected': '通过 Git 仓库跨设备同步笔记库并保留修改历史。',
  'settings.sync.git.checking': '正在检查仓库状态…',
  'settings.sync.git.connectButton': '连接远程仓库…',
  'settings.sync.git.signInNeeded': '需要登录',
  'settings.sync.git.addSignIn': '添加登录凭据…',
  'settings.sync.git.updateSignIn': '更新登录凭据…',
  'settings.sync.git.stopTitle': '停止同步此笔记库；本地记录与账号登录信息均会保留',
  'settings.sync.git.stopSyncing': '停止同步',
  'settings.sync.git.upToDate': '已是最新',
  'settings.sync.git.syncsInPrefix': '距下次同步还有 ',
  'settings.sync.git.syncing': '正在同步…',
  'settings.sync.git.authFailedGithub': '同步失败：GitHub 拒绝了凭据，请在“账号”中重新登录。',
  'settings.sync.git.syncFailed': '同步失败：{message}',
  'settings.sync.git.saveHistoryTitle': '立即提交历史记录；远程仓库将在静默五分钟后同步更新',
  'settings.sync.git.syncNow': '立即同步',
  'settings.sync.git.saveHistoryNow': '立即保存历史',
  'settings.sync.git.openOnGithub': '在 GitHub 中打开',
  'settings.sync.git.openBrowserError': '无法打开浏览器，请手动访问 {url}。',

  'settings.sync.repo.title': '连接远程仓库',
  'settings.sync.repo.question': '仓库托管在哪个平台？',
  'settings.sync.repo.github': 'GitHub',
  'settings.sync.repo.githubConnectedDesc': '新建私有仓库或选择已有仓库。',
  'settings.sync.repo.githubDisconnectedDesc': '登录账号后，新建或选择已有仓库。',
  'settings.sync.repo.other': '其他 Git 托管平台',
  'settings.sync.repo.otherDesc': '任意支持 HTTPS 的 Git 仓库。',

  'settings.sync.host.otherTitle': '其他 Git 托管平台',
  'settings.sync.host.updateTitle': '更新登录凭据',
  'settings.sync.host.addressLabel': '仓库地址',
  'settings.sync.host.usernameLabel': '用户名',
  'settings.sync.host.tokenLabel': '访问令牌或密码',
  'settings.sync.host.enterHttps': '请输入仓库的 HTTPS 地址。',
  'settings.sync.host.isGithub': '这是 GitHub 仓库，请返回并选择 GitHub。',
  'settings.sync.host.isSsh':
    '这是 SSH 地址，此处仅支持 HTTPS。请用 git 添加远程地址，Reflect 会自动识别。',
  'settings.sync.host.plainHttp': 'Reflect 不会通过明文 HTTP 发送凭据，请改用 HTTPS 地址。',

  'settings.sync.github.title': '连接 GitHub',
  'settings.sync.github.step.repo': '通过私有 GitHub 仓库同步此笔记库。',
  'settings.sync.github.step.auth': '登录 GitHub 以授权 Reflect 同步。',
  'settings.sync.github.step.finish': '正在连接你的仓库…',
  'settings.sync.github.step.connected': '已连接。',
  'settings.sync.github.createNew': '新建私有仓库',
  'settings.sync.github.newNameAria': '新仓库名称',
  'settings.sync.github.useExisting': '使用已有仓库',
  'settings.sync.github.existingAria': '已有仓库',
  'settings.sync.github.signedInAs': '当前登录账号：',
  'settings.sync.github.publicAlertTitle': '{owner}/{name} 是公开仓库。',
  'settings.sync.github.publicAlertBody':
    ' 互联网上的任何人都能查看该笔记库中的所有内容，包括标为私密的笔记。',
  'settings.sync.github.chooseAnother': '改选其他仓库',
  'settings.sync.github.syncPublic': '仍要使用公开仓库同步',
  'settings.sync.github.changeRepo': '更换仓库',
  'settings.sync.github.createGuidePrefix': '请在 GitHub 上创建 ',
  'settings.sync.github.createGuideSuffix': '，创建完成后 Reflect 会自动连接。',
  'settings.sync.github.createOnGithub': '前往 GitHub 创建…',
  'settings.sync.github.waitingRepo': '等待仓库创建完成…',
  'settings.sync.github.appHintPrefix': '若仍未连接，请',
  'settings.sync.github.appHintLink': '授权 Reflect 应用访问',
  'settings.sync.github.appHintSuffix': '该仓库。',
  'settings.sync.github.patHint': '若仍未连接，请确保你的个人访问令牌拥有该仓库的读写权限。',
  'settings.sync.github.grantAccessPrefix': '请授予 Reflect 访问 ',
  'settings.sync.github.grantAccessSuffix': ' 的权限以便同步。',
  'settings.sync.github.grantAccessBtn': '在 GitHub 中授权…',
  'settings.sync.github.onlySelectPrefix': '在 GitHub 授权页面中，建议选择 ',
  'settings.sync.github.onlySelectStrong': 'Only select repositories',
  'settings.sync.github.onlySelectSuffix': ' —— Reflect 只需要访问这一个仓库。',
  'settings.sync.github.waitingAccess': '等待授权完成…',

  // Accounts / GitHub auth
  'settings.accounts.github.legend': 'GitHub',
  'settings.accounts.github.descConnected': '已登录。用于 GitHub 仓库同步和通过私密链接分享笔记。',
  'settings.accounts.github.descDisconnected': '登录后可连接 GitHub 仓库或通过私密链接分享笔记。',
  'settings.accounts.github.signInButton': '登录 GitHub…',
  'settings.accounts.github.signInTitle': '登录 GitHub',
  'settings.accounts.github.signOutButton': '退出 GitHub 登录…',
  'settings.accounts.github.signOutTooltip': '从本机移除已保存的 GitHub 凭据',
  'settings.accounts.github.signOutTitle': '退出 GitHub 登录？',
  'settings.accounts.github.signOutDesc':
    '退出后将从本机移除 GitHub 凭据。所有依赖 GitHub 同步的笔记库将暂停同步，且无法再创建私密分享链接，直到重新登录。',
  'settings.accounts.github.tokenRejected': 'GitHub 拒绝了该令牌，请检查后重试。',
  'settings.accounts.github.pasteTokenFirst': '请先粘贴个人访问令牌。',
  'settings.accounts.github.usePatInstead': '改用个人访问令牌 (PAT)',
  'settings.accounts.github.signInInstead': '改用 GitHub 网页登录',
  'settings.accounts.github.patLabel': '个人访问令牌',
  'settings.accounts.github.checking': '验证中…',
  'settings.accounts.github.saveToken': '保存令牌',
  'settings.accounts.github.patHelpPrefix': '请粘贴包含 ',
  'settings.accounts.github.patHelpContents': 'Contents',
  'settings.accounts.github.patHelpAccessTo': ' 读写权限的细粒度个人访问令牌，作用范围为',
  'settings.accounts.github.patHelpRepoNamed': ' {repoName} 仓库',
  'settings.accounts.github.patHelpRepoGeneric': '你的仓库',
  'settings.accounts.github.patHelpSuffix':
    '（GitHub → Settings → Developer settings → Fine-grained tokens）。令牌仅存于系统钥匙串，不会写入笔记库。',
  'settings.accounts.github.codeCopied': '验证码已复制，请在打开的 GitHub 页面中粘贴：',
  'settings.accounts.github.codePrompt': '请在 GitHub 页面中输入以下一次性验证码：',
  'settings.accounts.github.openGithub': '打开 GitHub',
  'settings.accounts.github.copyAndOpen': '复制验证码并打开 GitHub',
  'settings.accounts.github.copyFailed': '无法自动复制，请先手动选中并复制上方验证码。',
  'settings.accounts.github.openFailed': '无法打开浏览器，请手动访问 {uri}。',

  // Import
  'settings.import.legend': 'Reflect Classic',
  'settings.import.description':
    '选择从 Reflect Classic 导出的 .zip 压缩包。笔记与附件会导入当前笔记库，不会覆盖已有内容。',
  'settings.import.pickerTitle': '导入 Reflect Classic 导出包',
  'settings.import.zipFilter': 'Zip 压缩包',
  'settings.import.button': '选择 zip 导入…',
  'settings.import.pending': '正在导入…',

  // About
  'settings.about.version': '版本 {version}',
  'settings.about.autoInstallUpdates': '自动安装更新',
  'settings.about.checkUpdates': '检查更新',
  'settings.about.checkingUpdates': '正在检查…',
  'settings.about.downloadingUpdates': '正在下载…',
  'settings.about.restartToUpdate': '重启以更新',
  'settings.about.upToDate': '已是最新版本。',
  'settings.about.updateAvailable': '发现新版本 {version}。',
  'settings.about.updateDownloading': '正在下载版本 {version}…',
  'settings.about.updateDownloadingPct': '正在下载版本 {version}… {percent}%',
  'settings.about.updateReady': '版本 {version} 已下载就绪。',
  'settings.about.licenses': '开源许可协议',
  'settings.about.logs': '运行日志',
  'settings.about.logsDesc': '反馈问题时，可将日志文件发送给支持团队。',
  'settings.about.revealFinder': '在访达中显示',
  'settings.about.showFolder': '在文件夹中显示',
  'settings.about.debug': '调试',
  'settings.about.triggerError': '触发测试报错',
  'settings.about.perfHud': '性能悬浮窗 (HUD)',
  'settings.about.perfHudDesc': '在屏幕角落显示帧率与手势耗时。',

  // Destructive
  'settings.destructive.thisGraph': '此笔记库',
  'settings.destructive.forgetLegend': '移除笔记库记录',
  'settings.destructive.forgetDesc': '从最近列表中移除此笔记库，磁盘上的文件不会被删除。',
  'settings.destructive.forgetButton': '移除笔记库',
  'settings.destructive.forgetTitle': '移除此笔记库？',
  'settings.destructive.forgetDialogPrefix': '将 ',
  'settings.destructive.forgetDialogSuffix': ' 从已保存的笔记库列表中移除，磁盘文件会保留。',
  'settings.destructive.forgetting': '正在移除…',
  'settings.destructive.deleteLegend': '删除笔记库',
  'settings.destructive.deleteDesc': '将选中的整个笔记库文件夹及其内部所有内容移至废纸篓。',
  'settings.destructive.deleteButton': '删除笔记库',
  'settings.destructive.deleteTitle': '删除此笔记库？',
  'settings.destructive.deleteDialogBeforeRoot': '将整个文件夹 ',
  'settings.destructive.deleteDialogBeforeName': ' 及其内部所有内容移至废纸篓。请输入 ',
  'settings.destructive.deleteDialogAfterName': ' 以确认操作。',
  'settings.destructive.graphNameAria': '笔记库名称',
}
