<!-- capture: WHOOP Support: Apple Health Integration | url: https://support.whoop.com/s/article/Apple-Health-Integration?language=en_US | read: 2026-12-10 in the desktop Browser pane (support.whoop.com is a client-rendered Salesforce site: curl returns HTTP 200 with an empty shell; no challenge or bot check was shown or solved) | text: the pane's page-text extraction of the rendered article, typed here verbatim because the pane cannot write files; blank lines collapsed; nothing paraphrased | publisher: WHOOP (vendor's own help centre) | article date shown on the page: Nov 26, 2026 | complete except the FAQ groups "Auto-Log Nutrition" and "Auto-Log Menstruation" and the last seven "General Questions" entries, which are omitted here as not relevant (they cover nutrition and cycle logging, reinstalling, access counts, calories, deleting data, source priority and recovery activities) -->

# Apple Health Integration

Nov 26, 2026

Overview

WHOOP members using on iOS can connect to Apple Health to sync:

Recovery Metrics: Resting Heart Rate (RHR), Blood Oxygen (SpO2), and Respiratory Rate.

Strain & Workouts: Import activities from Apple Health and sync WHOOP heart rate data.

Sleep Tracking: WHOOP automatically logs sleep sessions in Apple Health.

Body Measurements: WHOOP syncs height and weight from Apple Health for improved calorie tracking.

IN THIS ARTICLE:
How to Connect WHOOP to Apple Health
Managing Shared Data with Apple Health
Data Flow: What’s Imported & Exported?
Frequently Asked Questions

## How to Connect WHOOP to Apple Health

To enable Apple Health integration, follow these steps:

Ensure your WHOOP app is up to date by checking for the latest version in the App Store. To check: open the App Store app, type in WHOOP, tap on the page, and press “UPDATE” if it appears.

Open the WHOOP app, then navigate to the More menu.
Scroll down and select App Settings.
Tap Integrations.
Select Apple Health at the top of the page.
Tap Connect and follow the prompts.
Choose Turn on all or select specific data categories you want to sync.
Tap Allow to confirm the connection.

Note: WHOOP members can also enable Apple Health integration during the onboarding process when setting up their device.

## Managing Shared Data with Apple Health

To control what data WHOOP shares with Apple Health:

Open the Health app on your iPhone.
Tap your profile icon in the top right corner.
Select Apps.
Choose WHOOP from the list.
Toggle on or off the data categories you want WHOOP to sync.

## Data Flow: What’s Imported & Exported?

Imported from Apple Health to WHOOP

Workouts (e.g., running, cycling, strength training)
Workout routes (GPS-enabled activities)
Active Energy (calories burned)
Distance traveled
Mindful Minutes
Weight & Height
Heart Rate (during activities like Sleep, Running, Tennis, etc.)

Exported from WHOOP to Apple Health

Workouts (auto-detected activities)
Active Energy
Heart Rate (during activities like Sleep, Running, Tennis, etc.)
Sleep tracking
Resting Heart Rate (RHR)
Respiratory Rate
Blood Oxygen (SpO2)
Steps (if enabled in WHOOP settings)

WHOOP MG does not currently export ECG nor Blood Pressure Insights to Apple Health due to regulatory limitations.

## Frequently Asked Questions

Importing Data

How does WHOOP use Apple Health data?

WHOOP uses imported activity and biometric data to refine analytics and personalize your profile.

Why aren’t my Apple Health activities auto-creating workouts in WHOOP?

Ensure "read" permissions for WHOOP are enabled in Apple Health.

Some apps/devices require manual sync—try refreshing your WHOOP app.

Can I edit Apple Health activities once they are imported into WHOOP?

Yes, you can edit any imported activity for up to 30 days in the WHOOP app.

What happens if an imported Apple Health activity overlaps with an existing WHOOP auto-detected activity?

If an imported Apple Health activity overlaps with an existing WHOOP auto-detected activity, the imported activity will overwrite the auto-detected one, including the time bounds and activity type. If needed, you can easily edit the imported activity afterward to adjust those details.

Can I manually add activities in WHOOP?

Yes, you can manually log activities within the WHOOP app.

Exporting Data

Why do I see duplicate activities in Apple Health?

Duplicate activities can appear if multiple sources, such as WHOOP and another app or device, are writing workout data to Apple Health at the same time. If both import and export are enabled for WHOOP, this can increase the likelihood of duplicate entries. To help prevent this, you can disable "Workouts" export from WHOOP in your Apple Health settings.

What happens if I update or delete an activity in WHOOP after it’s exported to Apple Health?

WHOOP will update the corresponding entry in Apple Health.

Why is my HRV missing in Apple Health?

Apple Health uses SDNN (Standard Deviation of Normal-to-Normal) for HRV, while WHOOP calculates RMSSD (root mean square of successive differences).

WHOOP does not export HRV data to Apple Health at this time.

Can I disable WHOOP from writing workouts to Apple Health?

Yes, you can toggle off "Workouts" in Apple Health settings at any time.

[Omitted from this capture: "Auto-Log Nutrition", "Auto-Log Menstruation" and the remaining "General Questions" entries. See the capture header.]
