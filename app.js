/* Naengsu Studio · Micro web tool 03
 * 2027 Weekly Timeblock & Meeting 3-Line Summary — A4 PDF generator
 * 100% client-side: no network requests, no cookies, no tracking.
 */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var LS_KEY = 'naengsu-wt-03-planner-v1';
  var MODES = ['block', 'meet'];
  var THEMES = ['sage', 'navy', 'rose', 'charcoal'];
  var TYPES = ['focus', 'meet', 'admin'];
  var BRUSHES = ['focus', 'meet', 'admin', 'clear'];
  var HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
  var MIN_ACTIONS = 1, MAX_ACTIONS = 6, DEFAULT_ACTIONS = 3;
  var MAX_TASK = 70, MAX_CELL = 40, MAX_NOTE = 140, MAX_TITLE = 80, MAX_ATT = 140,
      MAX_DECISION = 180, MAX_ACTION = 80, MAX_OWNER = 40, MAX_NOTES = 400;
  var MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  /* ============================================================
   *  i18n dictionary
   * ============================================================ */
  var DICT = {
    en: {
      wdShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      taskPh: ['e.g., Finish the Q1 plan & deck', 'e.g., Review the campaign brief', 'e.g., Prep the client workshop'],
      decisionPh: ['e.g., Approve the $12k Q1 budget', 'e.g., Move the launch to Feb 2', 'e.g., Use the 30-second cut as the hero ad'],
      sample: {
        tasks: ['Finish Q1 plan & deck', 'Review campaign brief', 'Prep client workshop'],
        cells: [
          { d: 0, h: 9, t: 'focus', x: 'Deep work · Q1 plan' },
          { d: 0, h: 10, t: 'focus', x: 'Deep work · Q1 plan' },
          { d: 0, h: 11, t: 'meet', x: 'Team stand-up' },
          { d: 0, h: 12, t: 'admin', x: 'Lunch · inbox' },
          { d: 0, h: 14, t: 'focus', x: 'Q1 deck draft' },
          { d: 0, h: 15, t: 'focus', x: 'Q1 deck draft' },
          { d: 0, h: 16, t: 'meet', x: 'Client call' },
          { d: 1, h: 9, t: 'focus', x: 'Campaign brief' },
          { d: 1, h: 10, t: 'focus', x: 'Campaign brief' },
          { d: 1, h: 11, t: 'admin', x: 'Email · admin' },
          { d: 1, h: 13, t: 'meet', x: 'Design review' },
          { d: 1, h: 14, t: 'meet', x: 'Design review' },
          { d: 1, h: 15, t: 'focus', x: 'Workshop prep' },
          { d: 1, h: 16, t: 'focus', x: 'Workshop prep' },
          { d: 2, h: 9, t: 'focus', x: 'Deep work · Q1 plan' },
          { d: 2, h: 10, t: 'focus', x: 'Deep work · Q1 plan' },
          { d: 2, h: 11, t: 'admin', x: '1:1 check-ins' },
          { d: 2, h: 13, t: 'focus', x: 'Deck polish' },
          { d: 2, h: 14, t: 'focus', x: 'Deck polish' },
          { d: 2, h: 15, t: 'meet', x: 'Stakeholder sync' },
          { d: 3, h: 9, t: 'focus', x: 'Workshop prep' },
          { d: 3, h: 10, t: 'focus', x: 'Workshop prep' },
          { d: 3, h: 11, t: 'meet', x: 'Vendor call' },
          { d: 3, h: 13, t: 'admin', x: 'Expenses · admin' },
          { d: 3, h: 14, t: 'focus', x: 'Review feedback' },
          { d: 3, h: 15, t: 'focus', x: 'Review feedback' },
          { d: 4, h: 9, t: 'focus', x: 'Weekly wrap' },
          { d: 4, h: 10, t: 'admin', x: 'Inbox zero' },
          { d: 4, h: 11, t: 'meet', x: 'Week review' },
          { d: 4, h: 13, t: 'focus', x: 'Next-week plan' },
          { d: 4, h: 14, t: 'admin', x: 'Tidy notes' }
        ],
        note: 'Protect 09:00–11:00 for deep work.',
        meet: {
          title: '2027 Q1 Campaign Kickoff',
          attendees: 'Jisoo (PM), Minho (Design), Sara (Marketing), Alex (Sales)',
          decisions: [
            'Approve the $12k Q1 campaign budget.',
            'Move the launch to Feb 2 — one week earlier.',
            'Use the 30-second cut as the hero social ad.'
          ],
          actions: [
            { task: 'Share the revised media plan', owner: 'Jisoo', dueOff: 2 },
            { task: 'Send cutdown #1 and #2', owner: 'Minho', dueOff: 4 },
            { task: 'Confirm the influencer shortlist', owner: 'Sara', dueOff: 7 }
          ],
          notes: 'Next sync: Tuesday 10:00 — review the first ad drafts.'
        }
      },
      ui: {
        'meta.title': '2027 Weekly Timeblock & Meeting 3-Line Summary — A4 PDF — Naengsu Studio',
        'meta.desc': 'Free in-browser tool: block your week from 08:00 to 20:00 with focus, meeting and admin blocks, or write a 3-line meeting summary with an owner / due action table. Live A4 preview, copy summary, print or save as PDF, JSON & CSV export. No sign-up.',

        'band.text': 'Launch Special — 50% Off Naengsu Studio Guides',
        'band.codePrefix': 'Code',
        'band.auto': 'auto-applied',

        'nav.builder': 'Builder',
        'nav.resources': 'Resources',
        'nav.hub': 'Hub ↗',
        'nav.langAria': 'Language',

        'hero.eyebrow': 'Naengsu Studio · Free micro tool 03',
        'hero.title': 'Timeblock the week. <em>Summarize the meeting.</em>',
        'hero.lede': 'Block your week from 08:00 to 20:00 — focus, meetings and admin — and set your top three priorities. Or switch to the meeting mode and write a three-line summary with an owner / due-date action table. The A4 preview updates as you type: print it or save it as a PDF, copy the summary, or export JSON / CSV. Everything stays in your browser.',
        'hero.pill1': 'Weekly timeblocks',
        'hero.pill2': '3-line meeting summary',
        'hero.pill3': 'A4 1-page print / PDF',
        'hero.pill4': 'JSON & CSV export',
        'hero.pill5': 'No sign-up · No tracking',
        'hero.cta1': 'Open the builder',

        'tr.kicker': '01 — Builder',
        'tr.title': 'Plan the week. <em>Wrap the meeting in three lines.</em>',
        'tr.sub': 'Two tools in one page. In Weekly timeblock, pick a week, a theme colour, three priorities and paint blocks from 08:00 to 20:00. In Meeting summary, fill the title, decisions and action table. Both sheets update live and print on one A4 page.',

        'mode.aria': 'Builder mode',
        'mode.block': 'Weekly timeblock',
        'mode.blockBlurb': 'Week · Mon–Fri or Mon–Sun · 08:00–20:00 · top 3 priorities',
        'mode.meet': 'Meeting 3-line summary',
        'mode.meetBlurb': 'Title · date · attendees · 3 decisions · owner / due table',

        'bl.step1': '1 · Week',
        'bl.weekLabel': 'Week of (Monday)',
        'bl.thisWeek': 'This week',
        'bl.daysLabel': 'Days',
        'bl.days5': 'Mon – Fri',
        'bl.days7': 'Mon – Sun',
        'bl.step2': '2 · Theme color',
        'bl.step3': '3 · Top 3 priorities',
        'bl.step4': '4 · Block type',
        'bl.brushFocus': 'Focus',
        'bl.brushMeet': 'Meeting',
        'bl.brushAdmin': 'Admin',
        'bl.brushClear': 'Erase',
        'bl.brushHint': 'Pick a type, then click the strip on the left of a cell — or any blank cell — to paint it and type. Click a coloured cell to edit its text; pick Erase and click to empty a cell.',

        'theme.sage': 'Sage',
        'theme.navy': 'Navy',
        'theme.rose': 'Rose',
        'theme.charcoal': 'Charcoal',

        'tr.sample': 'Fill example',
        'tr.reset': 'Reset',
        'tr.saved': 'Saved automatically',
        'tr.savedAt': 'Saved · {time}',
        'tr.resetAsk': 'Clear the blocks, priorities and note on this weekly sheet? This cannot be undone.',
        'tr.resetAskMeet': 'Clear the meeting title, decisions and action items? This cannot be undone.',
        'tr.toastReset': 'Sheet cleared.',
        'tr.toastSample': 'Example filled.',
        'tr.toastThisWeek': 'Moved to this week — entries are kept.',
        'tr.toastResetMeet': 'Summary cleared.',
        'tr.toastSampleMeet': 'Meeting example filled.',

        'mt.step1': '1 · Meeting',
        'mt.titleLabel': 'Meeting name',
        'mt.titlePh': 'e.g., Q1 campaign kickoff',
        'mt.dateLabel': 'Date',
        'mt.today': 'Today',
        'mt.attendeesLabel': 'Attendees',
        'mt.attendeesPh': 'e.g., Jisoo (PM), Minho (Design), Sara (Marketing)',
        'mt.step2': '2 · Decisions — 3 lines',
        'mt.step3': '3 · Action items',
        'mt.addAction': '+ Add action',
        'mt.notesLabel': 'Notes / next step',
        'mt.notesPh': 'Any context worth keeping, or the next meeting date…',
        'mt.toastToday': 'Date set to today.',

        'prev.kicker': 'Live A4 preview',
        'prev.copy': '📋 Copy summary',
        'prev.exportJson': 'Export JSON',
        'prev.exportCsv': 'Export CSV',
        'prev.print': '🖨️ Print / Save as PDF',
        'prev.toastJson': 'JSON downloaded.',
        'prev.toastCsv': 'CSV downloaded.',
        'prev.toastCopy': 'Summary copied to clipboard.',
        'prev.toastCopyFail': 'Could not copy — please select the text and copy it manually.',

        'sheet.block.kicker': 'Weekly Timeblock',
        'sheet.block.foot': 'Weekly Timeblock',
        'sheet.tasksLabel': 'Top 3 priorities this week',
        'sheet.gridLabel': 'Timeblocks · 08:00 – 20:00',
        'sheet.gridHint': 'Focus · Meeting · Admin',
        'sheet.blockNote': 'One-line note for the week',
        'sheet.blockNotePh': 'What matters most this week? What will you protect?',
        'sheet.timeHead': 'Time',
        'sheet.days5tag': 'Mon – Fri',
        'sheet.days7tag': 'Mon – Sun',
        'sheet.noTask': 'Priority {n}',

        'sheet.meet.kicker': 'Meeting Summary',
        'sheet.meet.tag': 'Decision memo',
        'sheet.meet.foot': 'Meeting Summary',
        'sheet.attenLabel': 'Attendees',
        'sheet.decisionsLabel': 'Decisions — 3 lines',
        'sheet.actionsLabel': 'Action items',
        'sheet.actionsHint': 'Owner · due date',
        'sheet.actionsTask': 'Action',
        'sheet.actionsOwner': 'Owner',
        'sheet.actionsDue': 'Due',
        'sheet.notesLabel': 'Notes & next step',
        'sheet.noTitle': 'Untitled meeting',
        'sheet.noAttendees': 'Attendees not set',
        'sheet.noDecision': 'Decision {n}',
        'sheet.noAction': 'Action item {n}',
        'sheet.noNotes': '—',
        'sheet.noOwner': '—',
        'sheet.noDue': '—',

        'stats.titleBlock': 'This week',
        'stats.titleMeet': 'This summary',
        'stats.focus': 'Focus h',
        'stats.meetH': 'Meeting h',
        'stats.filled': 'Blocks',
        'stats.decisions': 'Decisions',
        'stats.actions': 'Actions',
        'stats.owners': 'Owners',
        'stats.noteBlock': 'Counted from the painted blocks on the current week. Saved only in this browser.',
        'stats.noteMeet': 'Counted from the decisions and action rows in this summary. Saved only in this browser.',

        'how.title': 'How to print it',
        'how.step1': 'Pick the week and days, then paint blocks with Focus, Meeting or Admin and type inside each cell.',
        'how.step2': 'Write your top three priorities and a one-line note. The A4 preview on the right updates as you type.',
        'how.step3': 'Press Print / Save as PDF. Choose A4, portrait, margins Default, scale 100%.',
        'how.tip': 'Print tip: turning off “Headers and footers” in your browser dialogue gives the cleanest page. JSON / CSV export lets you back up or open the week in a spreadsheet.',

        'howMeet.title': 'How to share it',
        'howMeet.step1': 'Fill the meeting name, date, attendees and three decision lines in the builder.',
        'howMeet.step2': 'Add action items with an owner and due date — the table on the A4 sheet updates live.',
        'howMeet.step3': 'Use Copy summary for email or chat, or Print / Save as PDF for a one-page A4 memo.',
        'howMeet.tip': 'Print tip: turning off “Headers and footers” in your browser dialogue gives the cleanest page. JSON / CSV export keeps a copy of every decision and action.',

        'done.title': 'Printed your sheet? Keep the week calm.',
        'done.sub': 'The 2027 Minimalist Daily & Weekly Planner pairs with this sheet — A4 printable PDF on Etsy ($8.90) and a 134-page paperback on Amazon ($14.99). Every Gumroad guide is 50% off with LAUNCH50.',
        'done.cta1': 'Etsy planner · $8.90 →',
        'done.cta2': 'Gumroad · 50% off →',

        'res.kicker': '02 — Keep going',
        'res.title': 'Free to start. <em>Calm upgrades</em> if you want more.',
        'res.sub': 'Everything below is a real, live Naengsu Studio item: free Notion and Gumroad starters, our other free browser tools, 50%-off Gumroad guides with LAUNCH50 (auto-applied in these links), two live books on Amazon, and the NaengsuStudio Etsy shop through our Share & Save link.',
        'res.freeTitle': 'Free starters',
        'free1.badge': 'Notion · Free',
        'free1.title': '2027 Weekly OS — Korean Lite',
        'free1.desc': 'A one-page weekly OS plus 3 AI prompts — the Korean taster, ready to duplicate in Notion.',
        'free1.cta': 'Duplicate on Notion',
        'free2.badge': 'Gumroad · $0+',
        'free2.title': 'Free Starter Kit · 10 pages',
        'free2.desc': 'A sampler of the planner and prompt packs — pay $0+ and keep it.',
        'free2.cta': 'Get the free kit',
        'free3.badge': 'Free tool 01 · EN / 한',
        'free3.title': '2027 AI Prompt Builder & Weekly Checklist',
        'free3.desc': 'Our first free browser tool: build work prompts and print a one-page weekly focus sheet.',
        'free3.cta': 'Open the free tool',
        'free4.badge': 'Free tool 02 · EN / 한',
        'free4.title': '2027 Habit & Goal Tracker — A4 PDF',
        'free4.desc': 'Weekly, monthly and 12-week habit sheets with a live A4 preview and JSON / CSV export.',
        'free4.cta': 'Open the free tool',
        'res.paidTitle': 'Digital guides & packs',
        'res.paidPill': '50% off',
        'paid.bundleBadge': 'Best value · All 6 products',
        'paid.bundleSub': '$63 value → $19.50 with LAUNCH50',
        'paid.bundleDesc': 'The Minimalist Planner, 30 AI Prompts, Second Brain & Life OS, Executive AI Prompt Bible and both kawaii planner packs — one ZIP, instant download.',
        'paid.bundleCta': 'Get the bundle',
        'paid.autoShort': 'applied automatically at checkout',
        'paid.get': 'Get it',
        'paid.allCta': 'See everything on the hub →',
        'paid.planSub': '30-page A4 & iPad PDF · printable',
        'paid.planDesc': 'A gentle 2027 structure: monthly spreads, weekly and daily time-blocks and habit trackers — the full-year companion to this sheet.',
        'paid.promptsSub': '38-page PDF + copy-paste Markdown',
        'paid.promptsDesc': 'Thirty copy-paste prompts for email, meetings, reports, analysis, planning and content.',
        'paid.sbSub': '46-page linked PDF + 12 databases + 12 templates · English',
        'paid.sbDesc': 'A calm Notion-style life OS: goals, projects, reviews and 9 trackers — the full-year companion to this sheet.',
        'paid.execSub': '60-page PDF + Markdown + CSV · English',
        'paid.execDesc': '50 executive-grade prompts for reports, proposals, strategy and meetings.',
        'paid.springSub': '30-page A4 colour planner + 18 transparent PNG stickers',
        'paid.springDesc': 'A seasonal 2027 planner for GoodNotes or print — January to June spreads plus 18 watercolour stickers.',
        'paid.bgSub': '50 JPG backgrounds · 30 ultrawide 16:9 + 20 square',
        'paid.bgDesc': 'Clean 4K backgrounds for slides, Notion covers and video calls — five themes with no text or watermark.',
        'paid.auditSub': '16-page A4 PDF + 3 CSV templates · English',
        'paid.auditDesc': 'A 16-page A4 money system: annual dashboard, monthly budget, a subscription audit with Keep · Downgrade · Cancel verdicts, a side-hustle log and 3 CSV templates.',
        'paid.mosSub': '16-page A4 PDF + 3 CSV templates + 5 AI prompts · English',
        'paid.mosDesc': 'A 16-page A4 meeting system: a 30-day meeting audit, meeting cost calculator, timeboxed agendas, a decision log, 3-line summaries and 3 CSV templates.',

        'res.booksTitle': 'Books & printable planners',
        'res.amazonHead': 'Live · 2',
        'res.amazonSub': 'Kindle eBook · Paperback',
        'book.am1meta': '50 prompts for reports, proposals, strategy & meetings',
        'book.am2meta': '134 pages · US Letter 8.5 × 11 · ASIN B0HX4LBDPH',
        'res.viewAmazon': 'View on Amazon',
        'res.etsyHead': 'Live · 7',
        'res.etsySub': 'printable PDF planners & digital packs — Share & Save link',
        'book.et1meta': '30 pages · A4 · print at home or on an iPad',
        'book.et2meta': '30× 16:9 + 20× 1:1 JPG · commercial use',
        'book.et3meta': 'transparent stickers · 1024 px',
        'book.et4meta': '14 pages · A4 · PDF + 3 CSV templates',
        'res.viewEtsy': 'View on Etsy',
        'res.etsyNote': 'More planner and sticker packs are in the same shop.',
        'res.viewEtsyShop': 'Visit the Etsy shop',

        'band2.title': 'Everything above is free. The guides keep the lights on.',
        'band2.sub': 'One-time purchases, instant download — 50% off with LAUNCH50, applied automatically through these links.',
        'band2.cta': 'See all products on the hub →',

        'footer.tagline': 'Calm 2027 systems & practical AI workflows — made in South Korea. Free micro tools, Notion templates and calm planners from one shelf.',
        'footer.ai': '<strong>AI disclosure.</strong> Naengsu Studio tools, templates, articles and this page were drafted and edited with the help of an AI assistant (Pickle AI assistant), and directed and reviewed by the publisher.',
        'footer.privacy': "Private by design: your blocks, priorities and meeting notes stay in this browser's local storage. No account, no server, no tracking.",
        'footer.made': 'Made with care — and a little AI.',

        'aria.task': 'Priority {n}',
        'aria.taskDone': 'Priority {n} done',
        'aria.cell': '{day} {time} block',
        'aria.applyType': 'Apply block type to {day} {time}',
        'aria.decision': 'Decision {n}',
        'aria.actionTask': 'Action {n}',
        'aria.actionOwner': 'Owner of action {n}',
        'aria.actionDue': 'Due date of action {n}',
        'aria.removeAction': 'Remove action {n}',

        'copy.date': 'Date',
        'copy.attendees': 'Attendees',
        'copy.decisions': 'Decisions',
        'copy.actions': 'Action items',
        'copy.notes': 'Notes',
        'copy.noTitle': 'Untitled meeting',
        'copy.noDecision': '(not set)',
        'copy.noTask': 'Action {n}',

        'csv.titleBlock': 'Naengsu Studio — Weekly Timeblock',
        'csv.titleMeet': 'Naengsu Studio — Meeting Summary',
        'csv.range': 'Week',
        'csv.exported': 'Exported',
        'csv.time': 'Time',
        'csv.task': 'Priority {n}',
        'csv.done': 'Done',
        'csv.note': 'Note',
        'csv.meeting': 'Meeting',
        'csv.date': 'Date',
        'csv.attendees': 'Attendees',
        'csv.decisions': 'Decisions',
        'csv.actions': 'Action items',
        'csv.action': 'Action',
        'csv.owner': 'Owner',
        'csv.due': 'Due',
        'csv.notes': 'Notes',
        'csv.typeFocus': 'Focus',
        'csv.typeMeet': 'Meeting',
        'csv.typeAdmin': 'Admin'
      }
    },

    ko: {
      wdShort: ['월', '화', '수', '목', '금', '토', '일'],
      taskPh: ['예) 1분기 기획안·발표자료 마무리', '예) 캠페인 브리프 검토', '예) 고객사 워크숍 준비'],
      decisionPh: ['예) 1분기 예산 $12k 승인', '예) 출시일을 2월 2일로 앞당김', '예) 30초 컷을 대표 광고로 사용'],
      sample: {
        tasks: ['1분기 기획안·발표자료 마무리', '캠페인 브리프 검토', '고객사 워크숍 준비'],
        cells: [
          { d: 0, h: 9, t: 'focus', x: '딥워크 · 1분기 기획안' },
          { d: 0, h: 10, t: 'focus', x: '딥워크 · 1분기 기획안' },
          { d: 0, h: 11, t: 'meet', x: '팀 스탠드업' },
          { d: 0, h: 12, t: 'admin', x: '점심 · 메일' },
          { d: 0, h: 14, t: 'focus', x: '발표자료 초안' },
          { d: 0, h: 15, t: 'focus', x: '발표자료 초안' },
          { d: 0, h: 16, t: 'meet', x: '고객사 통화' },
          { d: 1, h: 9, t: 'focus', x: '캠페인 브리프' },
          { d: 1, h: 10, t: 'focus', x: '캠페인 브리프' },
          { d: 1, h: 11, t: 'admin', x: '메일 · 행정' },
          { d: 1, h: 13, t: 'meet', x: '디자인 리뷰' },
          { d: 1, h: 14, t: 'meet', x: '디자인 리뷰' },
          { d: 1, h: 15, t: 'focus', x: '워크숍 준비' },
          { d: 1, h: 16, t: 'focus', x: '워크숍 준비' },
          { d: 2, h: 9, t: 'focus', x: '딥워크 · 기획안' },
          { d: 2, h: 10, t: 'focus', x: '딥워크 · 기획안' },
          { d: 2, h: 11, t: 'admin', x: '1:1 면담' },
          { d: 2, h: 13, t: 'focus', x: '발표자료 다듬기' },
          { d: 2, h: 14, t: 'focus', x: '발표자료 다듬기' },
          { d: 2, h: 15, t: 'meet', x: '이해관계자 싱크' },
          { d: 3, h: 9, t: 'focus', x: '워크숍 준비' },
          { d: 3, h: 10, t: 'focus', x: '워크숍 준비' },
          { d: 3, h: 11, t: 'meet', x: '업체 미팅' },
          { d: 3, h: 13, t: 'admin', x: '비용 정리' },
          { d: 3, h: 14, t: 'focus', x: '피드백 반영' },
          { d: 3, h: 15, t: 'focus', x: '피드백 반영' },
          { d: 4, h: 9, t: 'focus', x: '주간 마무리' },
          { d: 4, h: 10, t: 'admin', x: '받은편지함 정리' },
          { d: 4, h: 11, t: 'meet', x: '주간 리뷰' },
          { d: 4, h: 13, t: 'focus', x: '다음 주 계획' },
          { d: 4, h: 14, t: 'admin', x: '메모 정리' }
        ],
        note: '오전 9~11시는 딥워크로 비워두기.',
        meet: {
          title: '2027 1분기 캠페인 킥오프',
          attendees: '지수(PM), 민호(디자인), 세라(마케팅), 알렉스(세일즈)',
          decisions: [
            '1분기 캠페인 예산 $12k를 승인한다.',
            '출시일을 2월 2일로 일주일 앞당긴다.',
            '30초 컷을 대표 소셜 광고로 사용한다.'
          ],
          actions: [
            { task: '수정된 미디어 플랜 공유', owner: '지수', dueOff: 2 },
            { task: '컷다운 #1·#2 시안 전달', owner: '민호', dueOff: 4 },
            { task: '인플루언서 숏리스트 확정', owner: '세라', dueOff: 7 }
          ],
          notes: '다음 싱크: 화요일 10:00 — 첫 광고 시안 리뷰.'
        }
      },
      ui: {
        'meta.title': '2027 주간 타임블록 & 회의 3줄 요약 — A4 PDF — 냉수 스튜디오',
        'meta.desc': '브라우저에서 바로 쓰는 무료 도구: 08:00~20:00 주간 타임블록(집중·회의·관리)을 채우거나, 회의 결정사항 3줄과 담당자·기한 액션 표를 정리하세요. 실시간 A4 미리보기, 요약 복사, 인쇄/PDF 저장, JSON·CSV 내보내기. 가입 없음.',

        'band.text': '런칭 특가 — 냉수 스튜디오 가이드 50% 할인',
        'band.codePrefix': '코드',
        'band.auto': '자동 적용',

        'nav.builder': '도구',
        'nav.resources': '자료실',
        'nav.hub': '허브 ↗',
        'nav.langAria': '언어',

        'hero.eyebrow': '냉수 스튜디오 · 무료 마이크로 툴 03',
        'hero.title': '한 주를 블록으로, <em>회의는 세 줄로.</em>',
        'hero.lede': '08:00~20:00 사이에 집중·회의·관리 블록을 칠하고 핵심 우선순위 3개를 적어 보세요. 아니면 회의 모드로 전환해 결정사항 3줄과 담당자·기한 액션 표를 정리할 수 있습니다. 오른쪽 A4 미리보기는 입력하는 대로 바뀌며, 인쇄하거나 PDF로 저장하고, 요약을 복사하거나 JSON·CSV로 내보낼 수 있습니다. 모든 내용은 브라우저에만 저장됩니다.',
        'hero.pill1': '주간 타임블록',
        'hero.pill2': '회의 3줄 요약',
        'hero.pill3': 'A4 1페이지 인쇄 / PDF',
        'hero.pill4': 'JSON · CSV 내보내기',
        'hero.pill5': '가입 없음 · 추적 없음',
        'hero.cta1': '도구 열기',

        'tr.kicker': '01 — 만들기',
        'tr.title': '한 주를 설계하고, <em>회의는 세 줄로.</em>',
        'tr.sub': '한 페이지에 두 가지 도구가 있습니다. 주간 타임블록에서는 주·테마 색·우선순위 3개를 정하고 08:00~20:00을 블록으로 칠합니다. 회의 요약에서는 회의명·결정사항·액션 표만 채우면 됩니다. 두 장 모두 실시간으로 바뀌고 A4 한 장에 인쇄됩니다.',

        'mode.aria': '만들기 모드',
        'mode.block': '주간 타임블록',
        'mode.blockBlurb': '주간 · 월~금 또는 월~일 · 08:00–20:00 · 우선순위 3개',
        'mode.meet': '회의 3줄 요약',
        'mode.meetBlurb': '회의명 · 날짜 · 참석자 · 결정 3줄 · 담당자/기한 표',

        'bl.step1': '1 · 주간',
        'bl.weekLabel': '시작 주 (월요일)',
        'bl.thisWeek': '이번 주',
        'bl.daysLabel': '요일 수',
        'bl.days5': '월 – 금',
        'bl.days7': '월 – 일',
        'bl.step2': '2 · 테마 색',
        'bl.step3': '3 · 핵심 우선순위 3개',
        'bl.step4': '4 · 블록 유형',
        'bl.brushFocus': '집중',
        'bl.brushMeet': '회의',
        'bl.brushAdmin': '관리',
        'bl.brushClear': '지우기',
        'bl.brushHint': '유형을 고른 뒤 칸 왼쪽 띠(또는 빈 칸)를 누르면 그 유형으로 칠해지고 바로 입력할 수 있습니다. 색칠된 칸을 누르면 내용만 고치고, 지우기를 고른 뒤 누르면 칸이 비워집니다.',

        'theme.sage': '세이지',
        'theme.navy': '네이비',
        'theme.rose': '로즈',
        'theme.charcoal': '차콜',

        'tr.sample': '예시 채우기',
        'tr.reset': '초기화',
        'tr.saved': '자동 저장됨',
        'tr.savedAt': '저장됨 · {time}',
        'tr.resetAsk': '이 주간 시트의 블록·우선순위·메모를 모두 지울까요? 되돌릴 수 없습니다.',
        'tr.resetAskMeet': '회의명·결정사항·액션을 모두 지울까요? 되돌릴 수 없습니다.',
        'tr.toastReset': '시트를 비웠습니다.',
        'tr.toastSample': '예시를 채웠습니다.',
        'tr.toastThisWeek': '이번 주로 옮겼습니다 — 입력 내용은 유지됩니다.',
        'tr.toastResetMeet': '요약을 비웠습니다.',
        'tr.toastSampleMeet': '회의 예시를 채웠습니다.',

        'mt.step1': '1 · 회의 정보',
        'mt.titleLabel': '회의명',
        'mt.titlePh': '예) 1분기 캠페인 킥오프',
        'mt.dateLabel': '날짜',
        'mt.today': '오늘',
        'mt.attendeesLabel': '참석자',
        'mt.attendeesPh': '예) 지수(PM), 민호(디자인), 세라(마케팅)',
        'mt.step2': '2 · 결정사항 — 3줄',
        'mt.step3': '3 · 액션아이템',
        'mt.addAction': '+ 액션 추가',
        'mt.notesLabel': '메모 / 다음 단계',
        'mt.notesPh': '남겨 둘 맥락이나 다음 회의 일정을 적어 주세요…',
        'mt.toastToday': '날짜를 오늘로 설정했습니다.',

        'prev.kicker': '실시간 A4 미리보기',
        'prev.copy': '📋 요약 복사',
        'prev.exportJson': 'JSON 내보내기',
        'prev.exportCsv': 'CSV 내보내기',
        'prev.print': '🖨️ 인쇄 / PDF 저장',
        'prev.toastJson': 'JSON을 내려받았습니다.',
        'prev.toastCsv': 'CSV를 내려받았습니다.',
        'prev.toastCopy': '요약을 클립보드에 복사했습니다.',
        'prev.toastCopyFail': '복사하지 못했습니다 — 내용을 선택해 직접 복사해 주세요.',

        'sheet.block.kicker': '주간 타임블록',
        'sheet.block.foot': '주간 타임블록',
        'sheet.tasksLabel': '이번 주 핵심 우선순위 3개',
        'sheet.gridLabel': '타임블록 · 08:00 – 20:00',
        'sheet.gridHint': '집중 · 회의 · 관리',
        'sheet.blockNote': '이번 주 한 줄 메모',
        'sheet.blockNotePh': '이번 주 가장 중요한 것은? 무엇을 지킬까?',
        'sheet.timeHead': '시간',
        'sheet.days5tag': '월 – 금',
        'sheet.days7tag': '월 – 일',
        'sheet.noTask': '우선순위 {n}',

        'sheet.meet.kicker': '회의 요약',
        'sheet.meet.tag': '3줄 메모',
        'sheet.meet.foot': '회의 요약',
        'sheet.attenLabel': '참석자',
        'sheet.decisionsLabel': '결정사항 — 3줄',
        'sheet.actionsLabel': '액션아이템',
        'sheet.actionsHint': '담당자 · 기한',
        'sheet.actionsTask': '할 일',
        'sheet.actionsOwner': '담당자',
        'sheet.actionsDue': '기한',
        'sheet.notesLabel': '메모 & 다음 단계',
        'sheet.noTitle': '제목 없는 회의',
        'sheet.noAttendees': '참석자 미입력',
        'sheet.noDecision': '결정사항 {n}',
        'sheet.noAction': '액션아이템 {n}',
        'sheet.noNotes': '—',
        'sheet.noOwner': '—',
        'sheet.noDue': '—',

        'stats.titleBlock': '이번 주',
        'stats.titleMeet': '이번 요약',
        'stats.focus': '집중 시간',
        'stats.meetH': '회의 시간',
        'stats.filled': '블록',
        'stats.decisions': '결정',
        'stats.actions': '액션',
        'stats.owners': '담당자',
        'stats.noteBlock': '현재 주에 색칠된 블록에서 계산합니다. 이 브라우저에만 저장됩니다.',
        'stats.noteMeet': '이 요약의 결정사항과 액션에서 계산합니다. 이 브라우저에만 저장됩니다.',

        'how.title': '인쇄하는 방법',
        'how.step1': '주와 요일 수를 고른 뒤 집중·회의·관리로 블록을 칠하고, 각 칸에 내용을 입력합니다.',
        'how.step2': '핵심 우선순위 3개와 한 줄 메모를 적으면 오른쪽 A4 미리보기가 바로 바뀝니다.',
        'how.step3': '인쇄 / PDF 저장을 누르고 A4 세로, 여백 기본, 배율 100%를 선택합니다.',
        'how.tip': '인쇄 팁: 브라우저 인쇄 창에서 “머리글과 바닥글”을 끄면 가장 깔끔합니다. JSON·CSV로 내보내면 백업하거나 스프레드시트에서 열 수 있습니다.',

        'howMeet.title': '공유하는 방법',
        'howMeet.step1': '회의명·날짜·참석자와 결정사항 3줄을 입력합니다.',
        'howMeet.step2': '액션아이템에 담당자와 기한을 적으면 A4 시트의 표가 바로 바뀝니다.',
        'howMeet.step3': '요약 복사로 메일·메신저에 붙여넣거나, 인쇄 / PDF 저장으로 A4 한 장 메모를 만듭니다.',
        'howMeet.tip': '인쇄 팁: 브라우저 인쇄 창에서 “머리글과 바닥글”을 끄면 가장 깔끔합니다. JSON·CSV로 내보내면 결정과 액션을 그대로 보관할 수 있습니다.',

        'done.title': '시트를 인쇄했나요? 한 주를 차분하게 이어가세요.',
        'done.sub': '2027 Minimalist Daily & Weekly Planner가 이 시트와 잘 맞습니다 — Etsy A4 인쇄용 PDF($8.90), Amazon 134쪽 페이퍼백($14.99). Gumroad 가이드는 LAUNCH50으로 50% 할인됩니다.',
        'done.cta1': 'Etsy 플래너 · $8.90 →',
        'done.cta2': 'Gumroad · 50% 할인 →',

        'res.kicker': '02 — 이어서',
        'res.title': '무료로 시작하고, <em>필요하면 차분하게</em> 더하세요.',
        'res.sub': '아래 항목은 모두 지금 실제로 열려 있는 냉수 스튜디오 상품입니다: 무료 노션·Gumroad 스타터, 다른 무료 브라우저 도구, LAUNCH50 50% 할인 Gumroad 가이드(링크에 자동 적용), Amazon 판매 중인 책 2종, 그리고 Share & Save 링크로 연결된 NaengsuStudio Etsy 숍.',
        'res.freeTitle': '무료 스타터',
        'free1.badge': '노션 · 무료',
        'free1.title': '2027 주간 OS — 한국어 Lite',
        'free1.desc': '한 페이지 주간 OS와 AI 프롬프트 3종 — 노션에 바로 복제하는 한국어 맛보기.',
        'free1.cta': '노션에 복제하기',
        'free2.badge': 'Gumroad · $0+',
        'free2.title': '무료 스타터 킷 · 10쪽',
        'free2.desc': '플래너와 프롬프트 팩 맛보기 — $0+로 받아 두세요.',
        'free2.cta': '무료로 받기',
        'free3.badge': '무료 툴 01 · EN / 한',
        'free3.title': '2027 AI 프롬프트 빌더 & 주간 체크리스트',
        'free3.desc': '첫 번째 무료 브라우저 도구: 업무 프롬프트를 조립하고 주간 집중 시트를 인쇄합니다.',
        'free3.cta': '무료 도구 열기',
        'free4.badge': '무료 툴 02 · EN / 한',
        'free4.title': '2027 습관·목표 트래커 — A4 PDF',
        'free4.desc': '주간·월간·12주 습관 시트, 실시간 A4 미리보기와 JSON·CSV 내보내기.',
        'free4.cta': '무료 도구 열기',
        'res.paidTitle': '디지털 가이드 & 팩',
        'res.paidPill': '50% 할인',
        'paid.bundleBadge': '최고 가성비 · 6종 전체',
        'paid.bundleSub': '$63 상당 → LAUNCH50으로 $19.50',
        'paid.bundleDesc': 'Minimalist Planner, 30 AI Prompts, Second Brain & Life OS, Executive AI Prompt Bible, 그리고 카와이 플래너 팩 2종 — ZIP 하나로 즉시 다운로드.',
        'paid.bundleCta': '번들 받기',
        'paid.autoShort': '결제 시 자동 적용',
        'paid.get': '받기',
        'paid.allCta': '허브에서 전체 보기 →',
        'paid.planSub': '30쪽 A4 & 아이패드 PDF · 인쇄용',
        'paid.planDesc': '월간 스프레드, 주간·일간 타임블록, 습관 트래커 — 이 시트와 어울리는 1년짜리 동반자.',
        'paid.promptsSub': '38쪽 PDF + 복사용 Markdown',
        'paid.promptsDesc': '이메일·회의·보고·분석·기획·콘텐츠를 위한 복사용 프롬프트 30종.',
        'paid.sbSub': '46쪽 링크형 PDF + 데이터베이스 12종 + 템플릿 12종 · 영문',
        'paid.sbDesc': '목표·프로젝트·회고·트래커 9종을 담은 노션 스타일 라이프 OS.',
        'paid.execSub': '60쪽 PDF + Markdown + CSV · 영문',
        'paid.execDesc': '보고·제안·전략·회의를 위한 임원급 프롬프트 50종.',
        'paid.springSub': '30쪽 A4 플래너 + 투명 PNG 스티커 18종',
        'paid.springDesc': 'GoodNotes·인쇄용 2027 시즌 플래너 — 1~6월 스프레드와 수채화 스티커 18종.',
        'paid.bgSub': 'JPG 배경 50종 · 16:9 울트라와이드 30 + 정사각 20',
        'paid.bgDesc': '슬라이드·노션 커버·화상 통화용 4K 배경 — 글자 없는 5가지 테마.',
        'paid.auditSub': '16쪽 A4 PDF + CSV 템플릿 3종 · 영문',
        'paid.auditDesc': '16쪽 A4 가계 시스템: 연간 대시보드, 월 예산, 유지·다운그레이드·해지 판정을 내리는 구독 감사, 부업 수입 기록, CSV 템플릿 3종.',
        'paid.mosSub': '16쪽 A4 PDF + CSV 템플릿 3종 + AI 프롬프트 5종 · 영문',
        'paid.mosDesc': '16쪽 A4 회의 시스템: 30일 미팅 감사, 회의 비용 계산기, 타임박스 안건, 결정 로그, 3줄 요약, CSV 템플릿 3종.',

        'res.booksTitle': '책 & 인쇄용 플래너',
        'res.amazonHead': '판매 중 · 2',
        'res.amazonSub': 'Kindle 전자책 · 페이퍼백',
        'book.am1meta': '보고·제안·전략·회의를 위한 프롬프트 50종',
        'book.am2meta': '134쪽 · US Letter 8.5 × 11 · ASIN B0HX4LBDPH',
        'res.viewAmazon': 'Amazon에서 보기',
        'res.etsyHead': '판매 중 · 7',
        'res.etsySub': '인쇄용 PDF 플래너 & 디지털 팩 — Share & Save 링크',
        'book.et1meta': '30쪽 · A4 · 집에서 인쇄하거나 아이패드에',
        'book.et2meta': '16:9 30장 + 1:1 20장 JPG · 상업적 이용 가능',
        'book.et3meta': '투명 스티커 · 1024 px',
        'book.et4meta': '14쪽 · A4 · PDF + CSV 템플릿 3종',
        'res.viewEtsy': 'Etsy에서 보기',
        'res.etsyNote': '같은 숍에 더 많은 플래너와 스티커 팩이 있습니다.',
        'res.viewEtsyShop': 'Etsy 숍 방문하기',

        'band2.title': '위의 모든 것은 무료입니다. 가이드가 운영을 돕습니다.',
        'band2.sub': '1회 구매, 즉시 다운로드 — LAUNCH50으로 50% 할인(이 링크에서 자동 적용).',
        'band2.cta': '허브에서 전체 상품 보기 →',

        'footer.tagline': '차분한 2027 시스템과 실용적인 AI 워크플로 — 한국에서 만듭니다. 무료 마이크로 툴, 노션 템플릿, 차분한 플래너를 한 곳에.',
        'footer.ai': '<strong>AI 제작 고지.</strong> 냉수 스튜디오의 도구·템플릿·글과 이 페이지는 AI 비서(Pickle AI assistant)의 도움으로 초안을 잡고 다듬었으며, 제작자가 방향을 정하고 검토했습니다.',
        'footer.privacy': '기본이 비공개입니다: 블록·우선순위·회의 메모는 이 브라우저의 로컬 저장소에만 남습니다. 계정도, 서버도, 추적도 없습니다.',
        'footer.made': '정성과 약간의 AI로 만들었습니다.',

        'aria.task': '우선순위 {n}',
        'aria.taskDone': '우선순위 {n} 완료',
        'aria.cell': '{day} {time} 블록',
        'aria.applyType': '{day} {time} 블록 유형 칠하기',
        'aria.decision': '결정사항 {n}',
        'aria.actionTask': '액션 {n}',
        'aria.actionOwner': '액션 {n} 담당자',
        'aria.actionDue': '액션 {n} 기한',
        'aria.removeAction': '액션 {n} 삭제',

        'copy.date': '날짜',
        'copy.attendees': '참석자',
        'copy.decisions': '결정사항',
        'copy.actions': '액션아이템',
        'copy.notes': '메모',
        'copy.noTitle': '제목 없는 회의',
        'copy.noDecision': '(미입력)',
        'copy.noTask': '액션 {n}',

        'csv.titleBlock': '냉수 스튜디오 — 주간 타임블록',
        'csv.titleMeet': '냉수 스튜디오 — 회의 요약',
        'csv.range': '주간',
        'csv.exported': '내보낸 시각',
        'csv.time': '시간',
        'csv.task': '우선순위 {n}',
        'csv.done': '완료',
        'csv.note': '메모',
        'csv.meeting': '회의명',
        'csv.date': '날짜',
        'csv.attendees': '참석자',
        'csv.decisions': '결정사항',
        'csv.actions': '액션아이템',
        'csv.action': '할 일',
        'csv.owner': '담당자',
        'csv.due': '기한',
        'csv.notes': '메모',
        'csv.typeFocus': '집중',
        'csv.typeMeet': '회의',
        'csv.typeAdmin': '관리'
      }
    }
  };

  /* ============================================================
   *  State + helpers
   * ============================================================ */
  var state = null;
  var savedTimeStr = '';
  var toastTimer = null;

  function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function safeSet(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function toISO(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function parseISO(s) { var p = String(s).split('-').map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1); }
  function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
  function mondayOf(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return x; }
  function thisMondayISO() { return toISO(mondayOf(new Date())); }
  function isISO(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }

  function detectLang() {
    var nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return nav.indexOf('ko') === 0 ? 'ko' : 'en';
  }

  function blankActions() {
    var out = [];
    for (var i = 0; i < DEFAULT_ACTIONS; i++) out.push({ task: '', owner: '', due: '' });
    return out;
  }

  function blankState() {
    return {
      lang: detectLang(),
      theme: 'sage',
      mode: 'block',
      weekStart: thisMondayISO(),
      days: 5,
      brush: 'focus',
      tasks: [{ text: '', done: false }, { text: '', done: false }, { text: '', done: false }],
      cells: {},
      note: '',
      meeting: {
        title: '',
        date: toISO(new Date()),
        attendees: '',
        decisions: ['', '', ''],
        actions: blankActions(),
        notes: ''
      }
    };
  }

  function sanitizeCells(src) {
    var out = {};
    if (!src || typeof src !== 'object') return out;
    Object.keys(src).forEach(function (k) {
      var parts = k.split('|');
      if (parts.length !== 2) return;
      var iso = parts[0], hour = +parts[1];
      if (!isISO(iso) || HOURS.indexOf(hour) < 0) return;
      var c = src[k];
      if (!c || typeof c !== 'object') return;
      var t = TYPES.indexOf(c.t) >= 0 ? c.t : '';
      var x = typeof c.x === 'string' ? c.x.slice(0, MAX_CELL) : '';
      if (!t && !x) return;
      out[iso + '|' + hour] = { t: t, x: x };
    });
    return out;
  }

  function loadState() {
    var s = blankState();
    var raw = safeGet(LS_KEY);
    if (raw) {
      try {
        var o = JSON.parse(raw);
        if (o && typeof o === 'object') {
          if (o.lang === 'en' || o.lang === 'ko') s.lang = o.lang;
          if (THEMES.indexOf(o.theme) >= 0) s.theme = o.theme;
          if (MODES.indexOf(o.mode) >= 0) s.mode = o.mode;
          if (isISO(o.weekStart)) s.weekStart = toISO(mondayOf(parseISO(o.weekStart)));
          if (o.days === 5 || o.days === 7) s.days = o.days;
          if (BRUSHES.indexOf(o.brush) >= 0) s.brush = o.brush;
          if (Array.isArray(o.tasks)) {
            for (var i = 0; i < 3; i++) {
              var t = o.tasks[i] || {};
              s.tasks[i].text = typeof t.text === 'string' ? t.text.slice(0, MAX_TASK) : '';
              s.tasks[i].done = !!t.done;
            }
          }
          s.cells = sanitizeCells(o.cells);
          if (typeof o.note === 'string') s.note = o.note.slice(0, MAX_NOTE);
          if (o.meeting && typeof o.meeting === 'object') {
            var m = o.meeting, sm = s.meeting;
            if (typeof m.title === 'string') sm.title = m.title.slice(0, MAX_TITLE);
            if (isISO(m.date)) sm.date = m.date;
            if (typeof m.attendees === 'string') sm.attendees = m.attendees.slice(0, MAX_ATT);
            if (Array.isArray(m.decisions)) {
              for (var d = 0; d < 3; d++) sm.decisions[d] = typeof m.decisions[d] === 'string' ? m.decisions[d].slice(0, MAX_DECISION) : '';
            }
            if (typeof m.notes === 'string') sm.notes = m.notes.slice(0, MAX_NOTES);
            if (Array.isArray(m.actions) && m.actions.length) {
              var acts = [];
              m.actions.slice(0, MAX_ACTIONS).forEach(function (a) {
                var aa = a || {};
                acts.push({
                  task: typeof aa.task === 'string' ? aa.task.slice(0, MAX_ACTION) : '',
                  owner: typeof aa.owner === 'string' ? aa.owner.slice(0, MAX_OWNER) : '',
                  due: isISO(aa.due) ? aa.due : ''
                });
              });
              while (acts.length < MIN_ACTIONS) acts.push({ task: '', owner: '', due: '' });
              sm.actions = acts;
            }
          }
        }
      } catch (e) {}
    }
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'ko') s.lang = q;
    } catch (e) {}
    return s;
  }

  function save() {
    safeSet(LS_KEY, JSON.stringify(state));
    var d = new Date();
    savedTimeStr = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    setSavedLabel();
  }

  function setSavedLabel() {
    var D = DICT[state.lang];
    var txt = savedTimeStr ? D.ui['tr.savedAt'].replace('{time}', savedTimeStr) : D.ui['tr.saved'];
    ['#saveText', '#saveText2'].forEach(function (sel) {
      var el = $(sel); if (el) el.textContent = txt;
    });
  }

  /* ============================================================
   *  Dates & formatting
   * ============================================================ */
  function blockDates() {
    var s = parseISO(state.weekStart), out = [];
    for (var i = 0; i < state.days; i++) out.push(addDays(s, i));
    return out;
  }

  function fmtMonthDay(d, lang) {
    if (lang === 'ko') return (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
    return MONTHS_EN[d.getMonth()] + ' ' + d.getDate();
  }
  function fmtFull(d, lang) {
    if (lang === 'ko') return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
    return MONTHS_EN[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  }
  function fmtRange(a, b, lang) {
    if (lang === 'ko') {
      if (a.getFullYear() === b.getFullYear()) {
        if (a.getMonth() === b.getMonth()) return a.getFullYear() + '년 ' + (a.getMonth() + 1) + '월 ' + a.getDate() + '일 – ' + b.getDate() + '일';
        return a.getFullYear() + '년 ' + (a.getMonth() + 1) + '월 ' + a.getDate() + '일 – ' + (b.getMonth() + 1) + '월 ' + b.getDate() + '일';
      }
      return fmtFull(a, 'ko') + ' – ' + fmtFull(b, 'ko');
    }
    if (a.getFullYear() === b.getFullYear()) {
      if (a.getMonth() === b.getMonth()) return MONTHS_EN[a.getMonth()] + ' ' + a.getDate() + ' – ' + b.getDate() + ', ' + b.getFullYear();
      return MONTHS_EN[a.getMonth()] + ' ' + a.getDate() + ' – ' + MONTHS_EN[b.getMonth()] + ' ' + b.getDate() + ', ' + b.getFullYear();
    }
    return fmtFull(a, 'en') + ' – ' + fmtFull(b, 'en');
  }
  function fmtDayNum(d, lang) { return lang === 'ko' ? d.getDate() + '일' : String(d.getDate()); }

  function blockRangeLabel() {
    var d = blockDates();
    return fmtRange(d[0], d[state.days - 1], state.lang);
  }
  function meetingDateLabel() {
    return state.meeting.date ? fmtFull(parseISO(state.meeting.date), state.lang) : '—';
  }

  /* ============================================================
   *  i18n / theme / toast
   * ============================================================ */
  function applyI18n() {
    var ui = DICT[state.lang].ui;
    document.documentElement.lang = state.lang;
    document.title = ui['meta.title'];
    var md = $('#metaDesc'); if (md) md.setAttribute('content', ui['meta.desc']);
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n'); if (ui[k] != null) el.textContent = ui[k];
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html'); if (ui[k] != null) el.innerHTML = ui[k];
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph'); if (ui[k] != null) el.setAttribute('placeholder', ui[k]);
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria'); if (ui[k] != null) el.setAttribute('aria-label', ui[k]);
    });
    $$('.lang-toggle button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === state.lang ? 'true' : 'false');
    });
    setSavedLabel();
    syncTheme();
  }

  function syncTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    $$('#themeSwatches .theme-swatch').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-theme') === state.theme ? 'true' : 'false');
    });
    var pt = $('#previewTheme'); if (pt) pt.textContent = DICT[state.lang].ui['theme.' + state.theme];
  }

  function syncButtons() {
    $$('#modeTabs .mode-tab').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-mode') === state.mode ? 'true' : 'false');
    });
    $$('#daysTabs .seg-tab').forEach(function (b) {
      b.setAttribute('aria-pressed', +b.getAttribute('data-days') === state.days ? 'true' : 'false');
    });
    $$('#brushBtns .brush-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-brush') === state.brush ? 'true' : 'false');
    });
    syncTheme();
  }

  function toast(msg) {
    var el = $('#toast'); if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function escAttr(s) { return esc(s).replace(/"/g, '&quot;'); }

  /* ============================================================
   *  Block mode — controls (tasks)
   * ============================================================ */
  function renderTaskFields() {
    var box = $('#taskFields'); if (!box) return;
    var D = DICT[state.lang], ui = D.ui;
    box.innerHTML = '';
    state.tasks.forEach(function (t, i) {
      var row = document.createElement('div'); row.className = 'goal-field';
      var n = document.createElement('span'); n.className = 'goal-n'; n.textContent = '0' + (i + 1);
      var inp = document.createElement('input');
      inp.type = 'text'; inp.maxLength = MAX_TASK; inp.value = t.text || '';
      inp.placeholder = D.taskPh[i] || '';
      inp.autocomplete = 'off';
      inp.setAttribute('aria-label', ui['aria.task'].replace('{n}', i + 1));
      inp.addEventListener('input', function () {
        state.tasks[i].text = inp.value.slice(0, MAX_TASK);
        renderTaskList();
        save();
      });
      row.appendChild(n); row.appendChild(inp); box.appendChild(row);
    });
  }

  function renderTaskList() {
    var list = $('#taskList'); if (!list) return;
    var D = DICT[state.lang], ui = D.ui;
    list.innerHTML = '';
    state.tasks.forEach(function (t, i) {
      var li = document.createElement('li');
      li.className = 'goal-row' + (t.done ? ' done' : '');
      var lab = document.createElement('label'); lab.className = 'cell';
      var cb = document.createElement('input');
      cb.type = 'checkbox'; cb.className = 'box sm goal-cb'; cb.checked = !!t.done;
      cb.setAttribute('data-task', String(i));
      cb.setAttribute('aria-label', ui['aria.taskDone'].replace('{n}', i + 1));
      lab.appendChild(cb);
      var sp = document.createElement('span'); sp.className = 'goal-text';
      if (t.text && t.text.trim()) sp.textContent = t.text;
      else { sp.className += ' ph'; sp.textContent = ui['sheet.noTask'].replace('{n}', i + 1); }
      li.appendChild(lab); li.appendChild(sp); list.appendChild(li);
    });
  }

  /* ============================================================
   *  Block mode — the timeblock grid
   * ============================================================ */
  function cellKey(iso, hour) { return iso + '|' + hour; }

  function renderTbGrid() {
    var grid = $('#tbGrid'); if (!grid) return;
    var D = DICT[state.lang], ui = D.ui;
    var days = state.days, start = parseISO(state.weekStart);
    grid.style.setProperty('--cols', String(days));
    grid.setAttribute('data-days', String(days));
    var html = '';
    html += '<div class="tb-corner">' + esc(ui['sheet.timeHead']) + '</div>';
    var d, date, iso;
    for (d = 0; d < days; d++) {
      date = addDays(start, d);
      html += '<div class="tb-dayhead' + (d >= 5 ? ' we' : '') + '"><span class="dow">' + esc(D.wdShort[d]) +
        '</span><span class="dnum">' + esc(fmtDayNum(date, state.lang)) + '</span></div>';
    }
    HOURS.forEach(function (h) {
      var hm = pad2(h) + ':00';
      html += '<div class="tb-time">' + hm + '</div>';
      for (d = 0; d < days; d++) {
        iso = toISO(addDays(start, d));
        var c = state.cells[cellKey(iso, h)] || {};
        var type = TYPES.indexOf(c.t) >= 0 ? c.t : '';
        var val = c.x || '';
        var dayTxt = D.wdShort[d] + ' ' + fmtDayNum(addDays(start, d), state.lang);
        var aria = ui['aria.cell'].replace('{day}', dayTxt).replace('{time}', hm);
        var ariaStrip = ui['aria.applyType'].replace('{day}', dayTxt).replace('{time}', hm);
        html += '<div class="tb-cell" data-iso="' + iso + '" data-hour="' + h + '"' + (type ? ' data-type="' + type + '"' : '') + '>' +
          '<button class="tb-strip" type="button" aria-label="' + escAttr(ariaStrip) + '" tabindex="-1"></button>' +
          '<input class="tb-input" type="text" maxlength="' + MAX_CELL + '" value="' + escAttr(val) + '" aria-label="' + escAttr(aria) + '" autocomplete="off">' +
          '</div>';
      }
    });
    grid.innerHTML = html;
  }

  function paintCell(cell, type) {
    if (TYPES.indexOf(type) < 0) return;
    var key = cellKey(cell.getAttribute('data-iso'), cell.getAttribute('data-hour'));
    var cur = state.cells[key] || { t: '', x: '' };
    cur.t = type;
    state.cells[key] = cur;
    cell.setAttribute('data-type', type);
    updateStats(); save();
  }

  function clearCell(cell) {
    var key = cellKey(cell.getAttribute('data-iso'), cell.getAttribute('data-hour'));
    delete state.cells[key];
    cell.removeAttribute('data-type');
    var input = cell.querySelector('.tb-input');
    if (input) input.value = '';
    updateStats(); save();
  }

  function updateBlockLabels() {
    var D = DICT[state.lang], ui = D.ui;
    var r = blockRangeLabel();
    var wr = $('#weekRangeLabel'); if (wr) wr.textContent = r;
    var sr = $('#sheetRange'); if (sr) sr.textContent = r;
    var tag = $('#sheetDaysTag'); if (tag) tag.textContent = ui[state.days === 5 ? 'sheet.days5tag' : 'sheet.days7tag'];
    if (state.mode === 'block') {
      var pr = $('#previewRange'); if (pr) pr.textContent = r;
    }
  }

  /* ============================================================
   *  Meeting mode — controls
   * ============================================================ */
  function syncMeetFields() {
    var m = state.meeting;
    var ti = $('#meetTitleInput'); if (ti) ti.value = m.title || '';
    var di = $('#meetDateInput'); if (di) di.value = isISO(m.date) ? m.date : '';
    var ai = $('#meetAttendeesInput'); if (ai) ai.value = m.attendees || '';
    var ni = $('#meetNotesInput'); if (ni) ni.value = m.notes || '';
  }

  function renderDecisionFields() {
    var box = $('#decisionFields'); if (!box) return;
    var D = DICT[state.lang], ui = D.ui;
    box.innerHTML = '';
    state.meeting.decisions.forEach(function (val, i) {
      var row = document.createElement('div'); row.className = 'decision-field';
      var n = document.createElement('span'); n.className = 'decision-n'; n.textContent = '0' + (i + 1);
      var ta = document.createElement('textarea');
      ta.className = 'text-area'; ta.rows = 2; ta.maxLength = MAX_DECISION;
      ta.value = val || '';
      ta.placeholder = D.decisionPh[i] || '';
      ta.setAttribute('aria-label', ui['aria.decision'].replace('{n}', i + 1));
      ta.addEventListener('input', function () {
        state.meeting.decisions[i] = ta.value.slice(0, MAX_DECISION);
        renderMeetSheet(); updateStats(); save();
      });
      row.appendChild(n); row.appendChild(ta); box.appendChild(row);
    });
  }

  function renderActionRows() {
    var box = $('#actionRows'); if (!box) return;
    var ui = DICT[state.lang].ui;
    box.innerHTML = '';
    state.meeting.actions.forEach(function (a, i) {
      var row = document.createElement('div'); row.className = 'action-row';

      var top = document.createElement('div'); top.className = 'action-row-top';
      var n = document.createElement('span'); n.className = 'action-n'; n.textContent = '0' + (i + 1);
      var task = document.createElement('input');
      task.type = 'text'; task.className = 'text-input'; task.maxLength = MAX_ACTION;
      task.value = a.task || '';
      task.placeholder = state.lang === 'ko' ? '할 일 (예: 수정된 미디어 플랜 공유)' : 'Action (e.g., Share the revised media plan)';
      task.autocomplete = 'off';
      task.setAttribute('aria-label', ui['aria.actionTask'].replace('{n}', i + 1));
      task.addEventListener('input', function () {
        state.meeting.actions[i].task = task.value.slice(0, MAX_ACTION);
        renderMeetSheet(); updateStats(); save();
      });
      top.appendChild(n); top.appendChild(task);

      var bot = document.createElement('div'); bot.className = 'action-row-b';
      var owner = document.createElement('input');
      owner.type = 'text'; owner.className = 'text-input'; owner.maxLength = MAX_OWNER;
      owner.value = a.owner || '';
      owner.placeholder = state.lang === 'ko' ? '담당자' : 'Owner';
      owner.autocomplete = 'off';
      owner.setAttribute('aria-label', ui['aria.actionOwner'].replace('{n}', i + 1));
      owner.addEventListener('input', function () {
        state.meeting.actions[i].owner = owner.value.slice(0, MAX_OWNER);
        renderMeetSheet(); updateStats(); save();
      });
      var due = document.createElement('input');
      due.type = 'date'; due.className = 'date-input';
      due.value = a.due || '';
      due.setAttribute('aria-label', ui['aria.actionDue'].replace('{n}', i + 1));
      due.addEventListener('change', function () {
        state.meeting.actions[i].due = isISO(due.value) ? due.value : '';
        renderMeetSheet(); updateStats(); save();
      });
      var rm = document.createElement('button');
      rm.type = 'button'; rm.className = 'action-remove'; rm.textContent = '×';
      rm.setAttribute('aria-label', ui['aria.removeAction'].replace('{n}', i + 1));
      rm.disabled = state.meeting.actions.length <= MIN_ACTIONS;
      rm.addEventListener('click', function () {
        if (state.meeting.actions.length <= MIN_ACTIONS) return;
        state.meeting.actions.splice(i, 1);
        renderActionRows(); renderMeetSheet(); updateStats(); save();
      });
      bot.appendChild(owner); bot.appendChild(due); bot.appendChild(rm);

      row.appendChild(top); row.appendChild(bot);
      box.appendChild(row);
    });
    var cnt = $('#actionCount');
    if (cnt) cnt.textContent = state.meeting.actions.length + ' / ' + MAX_ACTIONS;
    var add = $('#addActionBtn');
    if (add) add.disabled = state.meeting.actions.length >= MAX_ACTIONS;
  }

  /* ============================================================
   *  Meeting mode — the sheet
   * ============================================================ */
  function renderMeetSheet() {
    var D = DICT[state.lang], ui = D.ui, m = state.meeting;

    var titleOut = $('#meetTitleOut');
    if (titleOut) titleOut.innerHTML = m.title.trim() ? esc(m.title) : '<span class="ph">' + esc(ui['sheet.noTitle']) + '</span>';

    var attOut = $('#meetAttendeesOut');
    if (attOut) attOut.innerHTML = m.attendees.trim() ? esc(m.attendees) : '<span class="ph">' + esc(ui['sheet.noAttendees']) + '</span>';

    var dateOut = $('#meetDateOut');
    if (dateOut) dateOut.textContent = meetingDateLabel();

    var dl = $('#decisionList');
    if (dl) {
      dl.innerHTML = '';
      for (var i = 0; i < 3; i++) {
        var txt = (m.decisions[i] || '').trim();
        var li = document.createElement('li'); li.className = 'decision-item';
        var num = document.createElement('span'); num.className = 'decision-num'; num.textContent = String(i + 1);
        var sp = document.createElement('span'); sp.className = 'decision-text';
        if (txt) sp.textContent = txt;
        else { sp.className += ' ph'; sp.textContent = ui['sheet.noDecision'].replace('{n}', i + 1); }
        li.appendChild(num); li.appendChild(sp); dl.appendChild(li);
      }
    }

    var body = $('#actBody');
    if (body) {
      body.innerHTML = '';
      m.actions.forEach(function (a, i) {
        var tr = document.createElement('tr');

        var tdTask = document.createElement('td');
        if ((a.task || '').trim()) tdTask.textContent = a.task;
        else { tdTask.className = 'ph'; tdTask.textContent = ui['sheet.noAction'].replace('{n}', i + 1); }

        var tdOwner = document.createElement('td');
        if ((a.owner || '').trim()) tdOwner.textContent = a.owner;
        else { tdOwner.className = 'ph'; tdOwner.textContent = ui['sheet.noOwner']; }

        var tdDue = document.createElement('td');
        tdDue.className = 'due' + ((a.due || '') ? '' : ' ph');
        tdDue.textContent = a.due ? fmtMonthDay(parseISO(a.due), state.lang) : ui['sheet.noDue'];

        tr.appendChild(tdTask); tr.appendChild(tdOwner); tr.appendChild(tdDue);
        body.appendChild(tr);
      });
    }

    var notesOut = $('#meetNotesOut');
    if (notesOut) notesOut.innerHTML = m.notes.trim() ? esc(m.notes) : '<span class="ph">' + esc(ui['sheet.noNotes']) + '</span>';
  }

  /* ============================================================
   *  Stats + mode
   * ============================================================ */
  function updateStats() {
    // Block stats
    var focus = 0, meetH = 0, filled = 0;
    var dates = blockDates();
    dates.forEach(function (dt) {
      var iso = toISO(dt);
      HOURS.forEach(function (h) {
        var c = state.cells[cellKey(iso, h)];
        if (!c) return;
        if (c.t === 'focus') focus++;
        if (c.t === 'meet') meetH++;
        if ((c.x && c.x.trim()) || c.t) filled++;
      });
    });
    var $f = $('#statFocus'); if ($f) $f.textContent = String(focus);
    var $m = $('#statMeetH'); if ($m) $m.textContent = String(meetH);
    var $fl = $('#statFilled'); if ($fl) $fl.textContent = String(filled);

    // Meeting stats
    var m = state.meeting;
    var dec = 0;
    m.decisions.forEach(function (d) { if (d && d.trim()) dec++; });
    var act = 0, own = 0;
    m.actions.forEach(function (a) {
      if ((a.task && a.task.trim()) || (a.owner && a.owner.trim()) || a.due) act++;
      if (a.owner && a.owner.trim()) own++;
    });
    var $d = $('#statDecisions'); if ($d) $d.textContent = dec + '/3';
    var $a = $('#statActions'); if ($a) $a.textContent = String(act);
    var $o = $('#statOwners'); if ($o) $o.textContent = String(own);
  }

  function renderMode() {
    var ui = DICT[state.lang].ui;
    var isBlock = state.mode === 'block';
    var cb = $('#controlsBlock'); if (cb) cb.hidden = !isBlock;
    var cm = $('#controlsMeet'); if (cm) cm.hidden = isBlock;
    var sb = $('#sheetBlock'); if (sb) sb.hidden = !isBlock;
    var sm = $('#sheetMeet'); if (sm) sm.hidden = isBlock;
    var stb = $('#statsBlock'); if (stb) stb.hidden = !isBlock;
    var stm = $('#statsMeet'); if (stm) stm.hidden = isBlock;
    var copyBtn = $('#copyBtn'); if (copyBtn) copyBtn.hidden = isBlock;
    $$('[data-mode-only]').forEach(function (el) {
      el.hidden = el.getAttribute('data-mode-only') !== state.mode;
    });
    var st = $('#statsTitle'); if (st) st.textContent = ui[isBlock ? 'stats.titleBlock' : 'stats.titleMeet'];
    var sn = $('#statsNote'); if (sn) sn.textContent = ui[isBlock ? 'stats.noteBlock' : 'stats.noteMeet'];
    var pm = $('#previewMode'); if (pm) pm.textContent = ui[isBlock ? 'mode.block' : 'mode.meet'];
    var pr = $('#previewRange'); if (pr) pr.textContent = isBlock ? blockRangeLabel() : meetingDateLabel();
    $$('#modeTabs .mode-tab').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-mode') === state.mode ? 'true' : 'false');
    });
    updateStats();
  }

  function renderAll() {
    var wsi = $('#weekStartInput'); if (wsi) wsi.value = state.weekStart;
    renderTaskFields();
    renderTaskList();
    renderTbGrid();
    renderDecisionFields();
    renderActionRows();
    renderMeetSheet();
    updateBlockLabels();
    syncButtons();
    renderMode();
    var bn = $('#blockNote'); if (bn) bn.value = state.note || '';
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'ko') return;
    if (state.lang === lang) return;
    state.lang = lang;
    applyI18n();
    renderAll();
    save();
  }

  /* ============================================================
   *  Sample / reset
   * ============================================================ */
  function fillBlockSample() {
    var D = DICT[state.lang], S = D.sample;
    state.tasks = S.tasks.map(function (x) { return { text: x, done: false }; });
    state.cells = {};
    var start = parseISO(state.weekStart);
    S.cells.forEach(function (c) {
      if (c.d < state.days) {
        state.cells[cellKey(toISO(addDays(start, c.d)), c.h)] = { t: c.t, x: c.x };
      }
    });
    state.note = S.note;
    var bn = $('#blockNote'); if (bn) bn.value = state.note;
    renderTaskFields(); renderTaskList(); renderTbGrid(); updateStats(); save();
    toast(D.ui['tr.toastSample']);
  }

  function resetBlock() {
    var D = DICT[state.lang];
    if (!window.confirm(D.ui['tr.resetAsk'])) return;
    state.tasks = [{ text: '', done: false }, { text: '', done: false }, { text: '', done: false }];
    state.cells = {};
    state.note = '';
    var bn = $('#blockNote'); if (bn) bn.value = '';
    renderTaskFields(); renderTaskList(); renderTbGrid(); updateStats(); save();
    toast(D.ui['tr.toastReset']);
  }

  function fillMeetSample() {
    var D = DICT[state.lang], S = D.sample.meet;
    var today = new Date();
    var m = state.meeting;
    m.title = S.title;
    m.date = toISO(today);
    m.attendees = S.attendees;
    m.decisions = S.decisions.slice();
    m.actions = S.actions.map(function (a) {
      return { task: a.task, owner: a.owner, due: toISO(addDays(today, a.dueOff)) };
    });
    m.notes = S.notes;
    syncMeetFields(); renderDecisionFields(); renderActionRows(); renderMeetSheet(); updateStats(); save();
    toast(D.ui['tr.toastSampleMeet']);
  }

  function resetMeet() {
    var D = DICT[state.lang];
    if (!window.confirm(D.ui['tr.resetAskMeet'])) return;
    state.meeting = {
      title: '', date: toISO(new Date()), attendees: '',
      decisions: ['', '', ''], actions: blankActions(), notes: ''
    };
    syncMeetFields(); renderDecisionFields(); renderActionRows(); renderMeetSheet(); updateStats(); save();
    toast(D.ui['tr.toastResetMeet']);
  }

  /* ============================================================
   *  Copy summary
   * ============================================================ */
  function buildSummary() {
    var D = DICT[state.lang], ui = D.ui, m = state.meeting;
    var isKo = state.lang === 'ko';
    var lines = [];
    lines.push('■ ' + (m.title.trim() || ui['copy.noTitle']));
    lines.push(ui['copy.date'] + ': ' + (m.date ? fmtFull(parseISO(m.date), state.lang) : '—'));
    lines.push(ui['copy.attendees'] + ': ' + (m.attendees.trim() || '—'));
    lines.push('');
    lines.push(ui['copy.decisions']);
    for (var i = 0; i < 3; i++) {
      lines.push((i + 1) + '. ' + ((m.decisions[i] || '').trim() || ui['copy.noDecision']));
    }
    lines.push('');
    lines.push(ui['copy.actions']);
    m.actions.forEach(function (a, i) {
      if (!((a.task || '').trim() || (a.owner || '').trim() || a.due)) return;
      var task = (a.task || '').trim() || ui['copy.noTask'].replace('{n}', i + 1);
      var owner = (a.owner || '').trim() || '—';
      var due = a.due ? fmtFull(parseISO(a.due), state.lang) : '—';
      lines.push((isKo ? '- ' : '- ') + task + ' / ' + owner + ' · ' + due);
    });
    if (m.notes.trim()) {
      lines.push('');
      lines.push(ui['copy.notes'] + ': ' + m.notes.trim());
    }
    return lines.join('\n');
  }

  function copySummary() {
    var ui = DICT[state.lang].ui;
    var text = buildSummary();
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.style.top = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        toast(ok ? ui['prev.toastCopy'] : ui['prev.toastCopyFail']);
      } catch (e) { toast(ui['prev.toastCopyFail']); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(ui['prev.toastCopy']); }, fallback);
    } else {
      fallback();
    }
  }

  /* ============================================================
   *  Export (JSON / CSV) — pure browser Blob download
   * ============================================================ */
  function download(name, text, mime) {
    try {
      var blob = new Blob([text], { type: mime });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = name; a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        if (a.parentNode) a.parentNode.removeChild(a);
        URL.revokeObjectURL(url);
      }, 500);
    } catch (e) {}
  }

  function exportJson() {
    var payload = {
      app: 'Naengsu Studio · 2027 Weekly Timeblock & Meeting 3-Line Summary',
      version: 1,
      exportedAt: new Date().toISOString(),
      lang: state.lang,
      theme: state.theme,
      mode: state.mode,
      weekStart: state.weekStart,
      days: state.days,
      range: blockRangeLabel(),
      tasks: state.tasks.map(function (t) { return { text: t.text, done: !!t.done }; }),
      cells: state.cells,
      note: state.note,
      meeting: state.meeting
    };
    var name = state.mode === 'meet'
      ? '2027-meeting-summary-' + (state.meeting.date || toISO(new Date())) + '.json'
      : '2027-weekly-timeblock-' + state.weekStart + '.json';
    download(name, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    toast(DICT[state.lang].ui['prev.toastJson']);
  }

  function csvCell(v) {
    var s = v == null ? '' : String(v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function buildBlockCsv() {
    var D = DICT[state.lang], ui = D.ui;
    var dates = blockDates();
    var rows = [];
    rows.push([ui['csv.titleBlock']]);
    rows.push([ui['csv.range'], blockRangeLabel()]);
    rows.push([ui['csv.exported'], new Date().toISOString()]);
    rows.push([]);
    var header = [ui['csv.time']];
    dates.forEach(function (d, i) { header.push(D.wdShort[i] + ' ' + toISO(d)); });
    rows.push(header);
    HOURS.forEach(function (h) {
      var row = [pad2(h) + ':00'];
      dates.forEach(function (d) {
        var c = state.cells[cellKey(toISO(d), h)];
        if (!c) { row.push(''); return; }
        var tag = c.t ? (ui['csv.type' + c.t.charAt(0).toUpperCase() + c.t.slice(1)] || c.t) : '';
        row.push(c.x ? ('[' + tag + '] ' + c.x) : ('[' + tag + ']'));
      });
      rows.push(row);
    });
    rows.push([]);
    state.tasks.forEach(function (t, i) {
      rows.push([ui['csv.task'].replace('{n}', i + 1), t.text, t.done ? ui['csv.done'] : '']);
    });
    rows.push([ui['csv.note'], state.note]);
    return '\uFEFF' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n') + '\r\n';
  }

  function buildMeetCsv() {
    var ui = DICT[state.lang].ui, m = state.meeting;
    var rows = [];
    rows.push([ui['csv.titleMeet']]);
    rows.push([ui['csv.meeting'], m.title]);
    rows.push([ui['csv.date'], m.date]);
    rows.push([ui['csv.attendees'], m.attendees]);
    rows.push([]);
    rows.push([ui['csv.decisions']]);
    for (var i = 0; i < 3; i++) rows.push([String(i + 1), m.decisions[i] || '']);
    rows.push([]);
    rows.push([ui['csv.actions']]);
    rows.push([ui['csv.action'], ui['csv.owner'], ui['csv.due']]);
    m.actions.forEach(function (a) { rows.push([a.task || '', a.owner || '', a.due || '']); });
    rows.push([]);
    rows.push([ui['csv.notes'], m.notes || '']);
    return '\uFEFF' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n') + '\r\n';
  }

  function exportCsv() {
    var ui = DICT[state.lang].ui;
    var name, csv;
    if (state.mode === 'meet') {
      name = '2027-meeting-summary-' + (state.meeting.date || toISO(new Date())) + '.csv';
      csv = buildMeetCsv();
    } else {
      name = '2027-weekly-timeblock-' + state.weekStart + '.csv';
      csv = buildBlockCsv();
    }
    download(name, csv, 'text/csv;charset=utf-8');
    toast(ui['prev.toastCsv']);
  }

  /* ============================================================
   *  Init
   * ============================================================ */
  function init() {
    state = loadState();
    document.documentElement.setAttribute('data-theme', state.theme);

    applyI18n();
    syncMeetFields();
    renderAll();

    // Mode tabs
    $$('#modeTabs .mode-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        var mode = b.getAttribute('data-mode');
        if (MODES.indexOf(mode) < 0 || mode === state.mode) return;
        state.mode = mode;
        renderMode();
        save();
      });
    });

    // Theme swatches
    $$('#themeSwatches .theme-swatch').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-theme');
        if (THEMES.indexOf(t) < 0) return;
        state.theme = t;
        syncTheme();
        save();
      });
    });

    // Days tabs
    $$('#daysTabs .seg-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        var d = +b.getAttribute('data-days');
        if ((d !== 5 && d !== 7) || d === state.days) return;
        state.days = d;
        syncButtons();
        updateBlockLabels();
        renderTbGrid();
        renderMode();
        save();
      });
    });

    // Brush buttons
    $$('#brushBtns .brush-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var br = b.getAttribute('data-brush');
        if (BRUSHES.indexOf(br) < 0) return;
        state.brush = br;
        syncButtons();
        save();
      });
    });

    // Week date input / jump
    $('#weekStartInput').addEventListener('change', function () {
      var v = String(this.value || '');
      if (!isISO(v)) { this.value = state.weekStart; return; }
      state.weekStart = toISO(mondayOf(parseISO(v)));
      this.value = state.weekStart;
      updateBlockLabels();
      renderTbGrid();
      renderMode();
      save();
    });
    $('#weekJumpBtn').addEventListener('click', function () {
      state.weekStart = thisMondayISO();
      $('#weekStartInput').value = state.weekStart;
      updateBlockLabels();
      renderTbGrid();
      renderMode();
      save();
      toast(DICT[state.lang].ui['tr.toastThisWeek']);
    });

    // Task checkboxes on the sheet (delegated)
    $('#sheetBlock').addEventListener('change', function (e) {
      var t = e.target;
      if (!t || !t.matches || !t.matches('.goal-cb')) return;
      var i = +t.getAttribute('data-task');
      if (!(i >= 0 && i < 3)) return;
      state.tasks[i].done = !!t.checked;
      var row = t.closest('.goal-row'); if (row) row.classList.toggle('done', !!t.checked);
      updateStats(); save();
    });

    // Timeblock grid — paint + type
    var grid = $('#tbGrid');
    grid.addEventListener('click', function (e) {
      var cell = e.target && e.target.closest ? e.target.closest('.tb-cell') : null;
      if (!cell) return;
      var input = cell.querySelector('.tb-input');
      var fromStrip = !!(e.target.closest && e.target.closest('.tb-strip'));
      var fromInput = e.target === input;
      if (state.brush === 'clear') {
        if (fromStrip || fromInput) clearCell(cell);
        return;
      }
      if (fromStrip) {
        paintCell(cell, state.brush);
        if (input) input.focus();
        return;
      }
      if (fromInput && !cell.getAttribute('data-type')) paintCell(cell, state.brush);
    });
    grid.addEventListener('focusin', function (e) {
      var t = e.target;
      if (!t || !t.classList || !t.classList.contains('tb-input')) return;
      var cell = t.closest('.tb-cell');
      if (cell && !cell.getAttribute('data-type') && state.brush !== 'clear') paintCell(cell, state.brush);
    });
    grid.addEventListener('input', function (e) {
      var input = e.target;
      if (!input || !input.classList || !input.classList.contains('tb-input')) return;
      var cell = input.closest('.tb-cell'); if (!cell) return;
      var key = cellKey(cell.getAttribute('data-iso'), cell.getAttribute('data-hour'));
      var text = input.value.slice(0, MAX_CELL);
      if (input.value.length > MAX_CELL) input.value = text;
      var cur = state.cells[key] || { t: '', x: '' };
      cur.x = text;
      if (!cur.t && text && state.brush !== 'clear' && TYPES.indexOf(state.brush) >= 0) {
        cur.t = state.brush;
        cell.setAttribute('data-type', cur.t);
      }
      if (!cur.x && !cur.t) { delete state.cells[key]; cell.removeAttribute('data-type'); }
      else state.cells[key] = cur;
      updateStats(); save();
    });

    // Block note
    $('#blockNote').addEventListener('input', function () {
      state.note = this.value.slice(0, MAX_NOTE);
      save();
    });

    // Meeting fields
    $('#meetTitleInput').addEventListener('input', function () {
      state.meeting.title = this.value.slice(0, MAX_TITLE);
      renderMeetSheet(); updateStats(); save();
    });
    $('#meetDateInput').addEventListener('change', function () {
      if (!isISO(this.value)) { this.value = state.meeting.date; return; }
      state.meeting.date = this.value;
      renderMeetSheet(); renderMode(); save();
    });
    $('#meetTodayBtn').addEventListener('click', function () {
      state.meeting.date = toISO(new Date());
      $('#meetDateInput').value = state.meeting.date;
      renderMeetSheet(); renderMode(); save();
      toast(DICT[state.lang].ui['mt.toastToday']);
    });
    $('#meetAttendeesInput').addEventListener('input', function () {
      state.meeting.attendees = this.value.slice(0, MAX_ATT);
      renderMeetSheet(); updateStats(); save();
    });
    $('#meetNotesInput').addEventListener('input', function () {
      state.meeting.notes = this.value.slice(0, MAX_NOTES);
      renderMeetSheet(); updateStats(); save();
    });

    // Action items add
    $('#addActionBtn').addEventListener('click', function () {
      if (state.meeting.actions.length >= MAX_ACTIONS) return;
      state.meeting.actions.push({ task: '', owner: '', due: '' });
      renderActionRows(); renderMeetSheet(); updateStats(); save();
      var inputs = $$('#actionRows .action-row-top .text-input');
      if (inputs.length) inputs[inputs.length - 1].focus();
    });

    // Sample / reset
    $('#sampleBtn').addEventListener('click', fillBlockSample);
    $('#resetBtn').addEventListener('click', resetBlock);
    $('#sampleMeetBtn').addEventListener('click', fillMeetSample);
    $('#resetMeetBtn').addEventListener('click', resetMeet);

    // Print / copy / export
    $('#printBtn').addEventListener('click', function () { window.print(); });
    $('#heroPrintBtn').addEventListener('click', function () { window.print(); });
    $('#copyBtn').addEventListener('click', copySummary);
    $('#exportJsonBtn').addEventListener('click', exportJson);
    $('#exportCsvBtn').addEventListener('click', exportCsv);

    // Language
    $$('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    syncButtons();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
