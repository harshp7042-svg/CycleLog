# CycleLog — Complete User & Feature Guide

**CycleLog** is a 100% private, offline-first Period, Fertility, Pregnancy & Pill Tracker. Everything you log stays strictly on your device (`localStorage`) — with no login, no ads, and no cloud tracking.

---

## Table of Contents
1. [App Layout & Navigation](#1-app-layout--navigation)
2. [PIN Lock Screen (Privacy Gate)](#2-pin-lock-screen-privacy-gate)
3. [Home Tab (Dashboard)](#3-home-tab-dashboard)
   - [Normal Cycle Mode](#normal-cycle-mode)
   - [Pregnancy Mode](#pregnancy-mode)
4. [Calendar Tab](#4-calendar-tab)
5. [Daily Log Bottom Sheet (`+` FAB)](#5-daily-log-bottom-sheet--fab)
6. [Insights Tab (Charts, History & Doctor Summary)](#6-insights-tab-charts-history--doctor-summary)
7. [Care Tab (Pills, Supplements, `.ics` & Self-Care)](#7-care-tab-pills-supplements-ics--self-care)
8. [Settings Tab (Themes, Modes, PIN & Backups)](#8-settings-tab-themes-modes-pin--backups)
9. [Offline & Install Tips (PWA / Android)](#9-offline--install-tips-pwa--android)

---

## 1. App Layout & Navigation

### Top Header
- **App Title & Subtitle:** Normally shows **CycleLog** with `"Period, Fertility & Care"` (or `"Pregnancy & Wellness Tracker"` in Pregnancy Mode). When **Discreet Mode** is turned on, the subtitle changes to **`Personal Wellness Log`** for privacy.
- **Mode Badge (`Pregnancy`):** Appears in the header whenever Pregnancy Mode is active (hidden in Discreet Mode).
- **Today Date Pill:** Shows today's date (e.g., `Dec 25`) at a glance.
- **Lock Button (Padlock Icon):** Appears in the top-right corner once you set a 4-digit PIN. Tap it anytime to immediately lock the app.

### Bottom Navigation (5 Tabs)
1. **Home** — Daily cycle/pregnancy ring, quick period button, phase tips, and reminders.
2. **Calendar** — Monthly color-coded overview of logged periods, predictions, fertile window, ovulation, and PMS.
3. **Insights** — Rolling averages, SVG trend charts, cycle history editor, and printable Doctor Summary.
4. **Care** — Daily pill/supplement checklist, streaks, monthly adherence, `.ics` calendar reminders, and self-care checklist.
5. **Settings** — Switch Cycle/Pregnancy mode, defaults, themes, Discreet Mode, PIN lock, and JSON/CSV backups.

### Quick Log `+` Button (FAB)
The floating **`+`** button at the bottom-right opens the **Daily Log Bottom Sheet** from any tab:
- On `Home`, `Insights`, `Care`, or `Settings`, it opens **Today's** log.
- On `Calendar`, it opens the **currently selected date's** log.

---

## 2. PIN Lock Screen (Privacy Gate)

When **4-Digit PIN Lock** is enabled in Settings, CycleLog opens on the Lock Screen before showing any health data:
- **4 Dots:** Fill up as you enter your 4 digits.
- **Numeric Keypad (`0–9`):** Tap digits on screen (or type `0–9` and `Backspace` on a physical keyboard).
- **Clear / Backspace:** Reset or remove the last digit.
- Your PIN is stored locally as a salted hash — never in plain text.

---

## 3. Home Tab (Dashboard)

### Smart In-App Reminder Banners (Top of Home)
Depending on your Reminder toggles in the `Care` tab and your current dates, helpful banners appear automatically:
- **Period Due Alert:** Appears 2 days before (or on) your predicted period start, with a quick **`Log Period`** button.
- **PMS Heads-Up:** Appears during your estimated pre-period comfort window, with a **`Comfort Tips`** shortcut to `Care`.
- **Ovulation & Fertile Window:** Appears during your estimated fertile days, with a **`View Calendar`** shortcut.
- **Missed Pill / Pending Supplement:** Alerts if a scheduled pill/supplement time has passed today, with a one-tap **`Mark Taken`** button.
- Tap **`×`** on any banner to dismiss it for the rest of the day.

---

### Normal Cycle Mode

1. **Circular Cycle Ring:**
   - Displays your **Current Phase** (`Menstrual`, `Follicular`, `Ovulation`, or `Luteal`), **Cycle Day** (e.g., `Day 12`), and a countdown (e.g., `Ovulation in 3 days`, `Period in 5 days`, `Period expected today`, or `2d past estimate`).
   - Colored ring segments visually show your period zone, fertile zone, and current day progress.
   - If no period has been logged yet, it shows `Welcome · Day —` and prompts you to tap `Period Started`.

2. **One-Tap Action Buttons:**
   - **`Period Started` / `Period Ended`:**
     - Tap **`Period Started`** on the first day of your period to start a new cycle entry and mark today.
     - While your period is ongoing, the button turns into **`Period Ended`** — tap it when bleeding stops to save the end date and calculate duration.
   - **`Log Today`:** Opens the Daily Log Bottom Sheet for today.

3. **Quick Stats Pills:**
   - **Avg Cycle / Default Cycle:** Rolling average cycle length (or your default `28d` until 2+ periods are logged).
   - **Avg Period:** Rolling average period duration (or your default `5d`).
   - **Next Est. / Late Badge:** Shows your next predicted period date, or a calm notice (`Xd late · cycles vary naturally`) if past the estimate.

4. **Current Phase Card:**
   - Explains what is happening in your current phase (`Menstrual`, `Follicular`, `Ovulation`, `Luteal`) and gives two practical tips:
     - **Self-Care Tip** (rest, warmth, movement)
     - **Food & Hydration** (nutrition ideas suited for that phase)

5. **Today's Wellness Log Snapshot:**
   - Shows tags for everything logged today (flow, moods, symptoms, water, sleep, energy, pills taken, and your note) with an **`Edit`** / **`+ Log`** button.

---

### Pregnancy Mode

Switch to **Pregnancy Mode** in `Settings → Tracking Mode`:

1. **Pregnancy Progress Ring:**
   - Displays your **Trimester** (`1st`, `2nd`, or `3rd`), exact gestational age (`Week X, Day Y`), and completion percentage out of 40 weeks.
2. **Pregnancy Info Grid:**
   - **Est. Due Date** (calculated as `LMP + 280 days`, or entered directly).
   - **Trimester** (`1st`, `2nd`, `3rd`).
   - **Countdown** (days remaining until estimated due date).
3. **Baby Size Comparison Card:**
   - Shows a weekly fruit/vegetable comparison from Week 4 through Week 40 (e.g., *Poppy Seed*, *Lime*, *Avocado*, *Mango*, *Watermelon*), estimated length, and a short milestone note.
4. **Kick Counter:**
   - Tap **`Tap Kick (+1)`** to count baby movements; the session timer (`00:00`) starts automatically on your first tap.
   - Tap **`Save Session`** to record the date, start time, duration, and kick count in your history list below, or **`Reset`** to clear the current session.
   - Tap **`×`** next to any saved session to delete it.
5. **Checkups & Appointments:**
   - Add upcoming scans or provider visits with **Date**, **Checkup / Visit** title, and optional **Notes / Questions**.
   - Check off completed visits with the checkbox or remove them with **`×`**.

---

## 4. Calendar Tab

1. **Month Toolbar:**
   - **`<` / `>` Arrows:** Move between months.
   - **`Today` Button:** Jump straight back to the current month and select today.
2. **Color-Coded Date Highlights:**
   - **Period (Solid Accent):** Days you logged a period or Light/Medium/Heavy flow.
   - **Predicted (Dashed Accent):** Estimated upcoming period days for the next 6 cycles.
   - **Fertile (Soft Teal):** Estimated 6–7 day fertile window.
   - **Ovulation (`★` Star):** Estimated ovulation day (~14 days before predicted next period).
   - **PMS (Soft Amber):** Estimated 5-day pre-period window.
   - **Small Dots at Bottom of Date:**
     - **Accent dot:** Daily log saved (moods, symptoms, wellness, or note).
     - **Teal dot:** At least one pill/supplement marked taken on that day.
3. **Interactive Tapping:**
   - Tap **any date** on the grid to select it and immediately open the **Daily Log Bottom Sheet** for that date.
   - The **Selected Date Card** below the calendar shows all status badges and logged items for the selected date, with an **`Edit Log`** / **`+ Log Day`** button.

---

## 5. Daily Log Bottom Sheet (`+` FAB)

Use this sheet to record detailed daily health & wellness entries for any date:
- **Date Navigation (`<` / `>`):** Quickly step backward or forward a day without closing the sheet.
- **Period & Flow:** Select `Spotting`, `Light`, `Medium`, or `Heavy` (tap an active pill again to unselect).
  - *Tip:* Selecting `Light`, `Medium`, or `Heavy` automatically syncs that date into your **Cycle History**.
- **Moods (Multi-select):** `Happy`, `Calm`, `Sensitive`, `Irritable`, `Anxious`, `Tired`, `Low`.
- **Symptoms (Multi-select):** `Cramps`, `Headache`, `Bloating`, `Back Pain`, `Acne`, `Fatigue`, `Cravings`, `Breast Tenderness`, `Nausea`.
- **Wellness Trackers:**
  - **Water (glasses):** `-` / `+` counter (`0–30`).
  - **Sleep (hours):** `-` / `+` stepper in `0.5` hour steps or direct numeric input (`0–24`).
  - **Energy Level:** `Low`, `Mid`, or `High` (tap active option again to clear).
  - **Movement:** `Exercise` or `Rest` (tap active option again to clear).
- **Optional Details (Tap to expand):**
  - **Discharge / Cervical Mucus:** `Dry`, `Sticky`, `Creamy`, `Watery`, `Egg-white`.
  - **Intimacy:** On/Off toggle switch.
  - **Basal Temp (°C):** Optional BBT value (`34.0–42.0°C`).
- **Personal Note:** Private free-text journal note (up to 800 characters).
- **Footer Buttons:**
  - **`Clear Day`:** Deletes all logged symptoms/flow/notes for that date.
  - **`Save Log`:** Saves everything locally and updates Home, Calendar, and Insights immediately.

---

## 6. Insights Tab (Charts, History & Doctor Summary)

1. **Smart Cycle Forecast:**
   - Initially uses your configured default (`28 days` cycle, `5 days` period).
   - Once you have 2 or more period start dates, it automatically switches to a **rolling average of your last 3–6 completed cycles**.
2. **Cycle Length Trend Chart:**
   - Bar + line SVG chart showing up to your last 8 cycle lengths alongside a dashed horizontal average line.
3. **Top Logged Symptoms & Moods:**
   - Horizontal bar charts ranking your **Top 5 Symptoms** and **Top 5 Moods** by total logged days.
4. **Cycle History:**
   - Lists every recorded cycle (newest first) with Start Date, End Date (or `Ongoing`), period duration, cycle length, and a **`Regular`** or **`Varied`** badge.
   - **`+ Add Cycle`:** Backfill past periods or add a cycle manually.
   - **`Edit` / `Delete`:** Adjust start/end dates or remove an entry.
5. **Doctor Summary View:**
   - Combines your average cycle length, average period length, total cycles recorded, last 6 cycles table, flow intensity breakdown, and top symptoms/moods.
   - **`Print / Save as PDF`:** Opens your device's print dialog cleanly formatted for paper or PDF export (navigation bars and buttons are hidden automatically).
6. **Estimates Only Notice:**
   - Clarifies that cycle, ovulation, fertile, and pregnancy dates are personal estimates only — not medical advice or contraception.

---

## 7. Care Tab (Pills, Supplements, `.ics` & Self-Care)

1. **Care Alert Banner:**
   - Highlights any missed/pending pill for today (with a **`Mark Taken`** shortcut) or confirms when all items for today are complete.
2. **Pill & Supplement Tracker:**
   - **Add Custom Item:** Enter any name (e.g., `Birth Control Pill`, `Iron Tablet`) and preferred daily time (`HH:MM`), then tap **`Add`**.
   - **Quick Presets:** One-tap chips (`+ Birth Control Pill`, `+ Iron Tablet`, `+ Vitamin D`, `+ Folic Acid`) add common items immediately.
   - **Daily Check-In:** Tap any item row to toggle **Taken today** (green checkmark).
   - **Streak Counter:** Tracks consecutive days taken (`Xd streak`).
   - **Monthly Adherence Grid:** Shows your overall adherence percentage (`%`) for the current month and daily colored circles:
     - **Green:** All scheduled items taken
     - **Amber:** Some items taken
     - **Red:** Missed day
     - **Faded:** Future or before tracking started
3. **Reminders & Offline Calendar Alerts:**
   - **In-App Toggles:** Turn `Period Due Alert`, `PMS Heads-Up`, `Ovulation & Fertile Window`, `Daily Pill Check`, and `Browser Notifications (While Active)` on or off.
   - **`Add Next Period to Phone Calendar (.ics)`:** Downloads a calendar event with a 2-day-prior and day-of alarm so your phone's native calendar app notifies you reliably offline.
   - **`Add Daily Pill Reminder (.ics)`:** Downloads a recurring daily calendar event at your pill's preferred time.
4. **Self-Care Comfort Checklist:**
   - Daily checkable comfort habits covering cramps (warmth), hydration, gentle movement, balanced PMS fuel, and rest.

---

## 8. Settings Tab (Themes, Modes, PIN & Backups)

1. **Tracking Mode:**
   - Switch between **`Cycle Mode`** and **`Pregnancy Mode`**.
   - In Pregnancy Mode, enter either **Last Period Date (LMP)** or **Estimated Due Date** — the other auto-calculates (`±280 days`).
2. **Cycle Defaults:**
   - Customize **Default Cycle Length** (`18–60` days) and **Default Period Duration** (`1–15` days).
3. **Appearance & Privacy:**
   - **Color Mode:** Switch between **`Light`** and **`Dark`** mode.
   - **Accent Theme:** Choose from **`Rose`**, **`Lavender`**, **`Sage`**, or **`Peach`**.
   - **Discreet Mode:** Toggle on to change the app header subtitle to **`Personal Wellness Log`** and soften reminder banner wording.
   - **4-Digit PIN Lock:** Tap **`Enable PIN`** to protect app launch, **`Change PIN`** to update it, or **`Disable`** to turn it off.
4. **Data Backup & Safety:**
   - **`Export JSON Backup`:** Downloads a full `.json` backup of all cycles, logs, pills, pregnancy data, and settings (excluding your PIN hash for cross-device safety).
   - **`Import JSON Backup`:** Restores data from a CycleLog `.json` backup after schema validation and confirmation.
   - **`Export CSV Report`:** Downloads a spreadsheet-ready `.csv` table of all logged dates, periods, moods, symptoms, wellness metrics, pills, and notes.
   - **`Load Sample Data`:** Populates 5 sample cycles, logs, and supplements so you can preview charts and calendar views immediately.
   - **`Clear All Data`:** Permanently erases all local CycleLog data after confirmation.

---

## 9. Offline & Install Tips (PWA / Android)

- **Install on Phone / Desktop:** Open CycleLog over HTTPS (e.g., Vercel or GitHub Pages) and tap **Install App** / **Add to Home Screen** in your browser menu.
- **Offline Usage:** The Service Worker caches all core files (`index.html`, `styles.css`, `app.js`, `manifest.json`, `icon.png`) so the app opens and works without internet access.
- **Backups Recommended:** Because data lives strictly in your browser/device `localStorage`, export a **JSON Backup** periodically or before clearing browser storage/uninstalling the app.
