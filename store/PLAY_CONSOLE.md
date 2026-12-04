# Play Console: listing text, declarations, policy checks

## 1. Store listing (English)

**App name (max 30):** Simple Weather Forecast

**Short description (max 80):**
Current weather and a 3-day forecast for any city. Opens offline.

**Full description (max 4000):**
Simple Weather Forecast shows the weather for the city you search, without accounts, ads or clutter.

What you can see:
- Current temperature and conditions
- Humidity, wind speed and "feels like" temperature
- Forecast for the next 3 days with daily high and low
- A background colour that changes with the weather

How it works:
- Type a city name and tap Search.
- Or tap "Use my location" to see the weather where you are. This is optional, and the app asks for permission only when you tap the button.
- Your last result is saved on your device. When you have no internet, the app still opens and shows that saved weather, with a note that it may be out of date. A new search needs an internet connection.

Privacy:
- No sign-in, no ads and no tracking.
- The city name or approximate location you choose is sent to Open-Meteo to get the weather. Nothing is kept by the developer.

Weather data is provided by Open-Meteo.com. Forecasts are estimates and can change, so please check official sources for severe weather warnings.

## 2. Graphics
- App icon: `store/icon-512.png` (512x512 PNG)
- Feature graphic: `store/banner-1024x500.png` (1024x500)
- Phone screenshots: you must add at least 2 from a real phone (min 320px, max 3840px, 16:9 or 9:16). Take them from the installed APK. Show real app screens only.

## 3. App content declarations (answers)

| Section | Answer |
|---|---|
| App or game | App |
| Free or paid | Free (cannot be changed to paid later) |
| Privacy policy URL | `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO/privacy.html` |
| Ads | No, app does not contain ads |
| App access | All functionality available without login or special access |
| Target audience | 18 and over (or 13+). Do NOT select under-13 groups, that triggers the Families policy |
| News app | No |
| COVID-19 / health app | No |
| Government app | No |
| Financial features | None |
| Advertising ID | No (app does not use it) |
| Content rating (IARC) | Category: "Utility, Productivity, Communication or Other". Answer No to violence, sexual content, profanity, drugs, gambling, user-generated content, location sharing with other users, digital purchases. Expected result: Everyone / PEGI 3 |
| Category / tags | Weather |
| Contact email | Your email (shown publicly) |

## 4. Data safety form

Does the app collect or share any user data? **Yes** (only location, see below)
Is all data encrypted in transit? **Yes** (HTTPS to Open-Meteo)
Can users request data deletion? Developer stores no user data. Choose the option that says you do not collect/retain data off-device, or "no" for account deletion since there are no accounts.

| Data type | Collected | Shared | Purpose | Optional |
|---|---|---|---|---|
| Approximate location | Yes (sent to Open-Meteo only if user taps "Use my location") | No: Open-Meteo acts as a service provider that processes it only to return weather. If you prefer the safest answer, mark as Shared | App functionality | Yes, optional |
| Precise location | No (app only requests coarse location) | | | |
| Personal info, financial, health, messages, photos, contacts, app activity, device IDs | No | | | |

Note: city names typed in search are not personal data by Google's definition, so nothing to declare for them.

## 5. Policy checks (done against this app)

- Description matches the app: every feature listed exists in the code (search, current weather, humidity/wind/feels like, 3 days, optional location, offline last result).
- No false claims: "works offline" is described honestly as "opens offline and shows last saved weather", not live weather offline. No claims like "most accurate", "#1", "free forever", or ratings/awards.
- No misleading metadata: name is under 30 characters, no emojis, no ALL CAPS, no keyword stuffing, no mention of other brands or "best/top".
- Permissions: only INTERNET and ACCESS_COARSE_LOCATION. Location is asked only after a user tap (runtime, in context) and the app works without it.
- Privacy policy: public URL, names the developer and email, matches the Data safety form, and says what is sent to Open-Meteo.
- No ads, no analytics, no third-party SDKs: nothing else to disclose.
- Attribution: "Weather data by Open-Meteo.com" link shown in the app, as their license asks.
- Original work: design is your own. Do not use the Facebook post's logo or images.
- Minimum functionality policy: app has real functionality, not just a website wrapper with nothing offline; it has an offline cache and native permission handling.

### Things only you can confirm
1. **Open-Meteo is free for non-commercial use only.** Free app with no ads and no revenue is fine. If you add ads or sell the app, buy their commercial API plan first or switch provider.
2. **Target API level:** Play requires new apps to target a recent Android API. The build uses Capacitor 7 (targets API 35). Check "App bundle explorer / Pre-launch report" in Play Console. If it says the target is too low, update the Capacitor version in `package.json`.
3. **Personal developer accounts** need a closed test with at least 12 testers for 14 days before applying for production. Organization accounts do not.
4. **Identity verification:** Google asks for ID and address (and a phone for contact). Use real details.
5. Re-read the Data safety form once more before submitting. You are legally responsible for its accuracy.
