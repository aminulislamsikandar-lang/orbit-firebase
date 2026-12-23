# Razorpay payments (Jonaki)

One payment unlocks every non-free video for `PAY_DAYS` days. The server (never the browser) makes the order, checks the payment signature and
writes `subscriptions/<uid>.until`, the same document `hasAccess()` in `server.js` already reads.

## Render env vars (Environment tab of the orbit-firebase service)

| Name | Value |
| --- | --- |
| `RAZORPAY_KEY_ID` | `rzp_test_...` first, `rzp_live_...` after Razorpay approves |
| `RAZORPAY_KEY_SECRET` | the matching Key Secret (server only) |
| `PAY_AMOUNT_RUPEES` | optional, default 99 (use 1 while testing) |
| `PAY_DAYS` | optional, default 365 |
| `RAZORPAY_WEBHOOK_SECRET` | the secret you type when you add the webhook in the Razorpay Dashboard (see Webhook below). NOT the Key Secret. Without it the webhook answers 503 and payments still work through the browser, but a payment the browser never confirmed is not rescued |
| `REQUIRE_SUBSCRIPTION` | `true` (paid videos stay locked until someone pays) |
| `FIREBASE_SERVICE_ACCOUNT` | already set for the daily limits; payments need it too |

## Test mode
UPI: `success@razorpay` (pays) or `failure@razorpay` (fails). Card: `4111 1111 1111 1111`, any future expiry, any CVV, OTP page: Success.
Open a paid video while logged in, press "Videos unlock karo". Check Razorpay Dashboard > Test Mode > Transactions, and Firestore `subscriptions/<uid>` and `payments/<payment id>`.

## Webhook (set this up before going live)
The browser confirms a payment right after it is made. If the student closes the tab or loses the network at that moment, the money is taken but the browser never tells the server. The webhook is Razorpay telling the server itself, so that payment unlocks anyway. It also takes the days back after a full refund.

1. Razorpay Dashboard > Account & Settings > Webhooks > Add New Webhook (do it in Test Mode first, then again in Live Mode).
2. Webhook URL: `https://orbit-firebase.onrender.com/api/pay/webhook`
3. Secret: type a long random string of your own. Put the same string in the Render variable `RAZORPAY_WEBHOOK_SECRET`.
4. Active events: `order.paid` and `refund.processed`. (`payment.captured` also works and does the same as `order.paid`; it is not needed.)
5. Save. Render restarts by itself when you change a variable.

Check: make a test payment. In the Render logs a line `[pay] webhook unlocked pay_...` appears when the webhook was the first to confirm it; if the browser was first you see nothing, which is fine (a payment unlocks only once). In Razorpay > Webhooks you can see each delivery and its answer (200 is good).
If the server was asleep or failed, Razorpay tries again for up to 24 hours, so nothing is lost.

## Refunds
Refund from the Razorpay Dashboard (Transactions > the payment > Refund). When the refund is processed the webhook arrives:
- A full refund (or partial refunds that add up to the full amount) takes back the days that payment gave: `subscriptions/<uid>.until` moves back by that payment's days, never below now. Days from other payments stay. The payment's own `payments/<payment id>` document gets `refunded`, `refundIds`, `revoked: true`.
- A partial refund is only written on the payment document (`refunded`). Change `subscriptions/<uid>.until` by hand if you want to take days back.
- The same refund event arriving twice takes nothing more.

## Plans, coupon and the Kid free tier
**Two plans, each Rs 499 per month, one does not open the other.** *Classes* (all classes and courses) and *Kid* (Kid mode). A student pays for the plan of the account he uses: the Classes plan fills `subscriptions/<uid>.until`, the Kid plan fills `subscriptions/<uid>.kidUntil`. Payments made before the plans existed count as Classes. A full refund takes back days from the field of that payment's plan.

**Render variables**
| Variable | Meaning | Value for Rs 499 / month |
| --- | --- | --- |
| `PAY_AMOUNT_RUPEES` | Classes price (list price) | `499` |
| `PAY_KID_AMOUNT_RUPEES` | Kid price (default = Classes price) | `499` |
| `PAY_DAYS` | days one payment gives | `30` |
| `COUPON_CODE` | the secret coupon (6+ letters/digits, any case, dashes ignored); empty = no coupon | e.g. `EARLY-50-K7QX` |
| `COUPON_RUPEES` | price with the coupon | `119` |
| `COUPON_MAX` | how many people can use it | `50` |
| `COUPON_GRACE_DAYS` | days after the end of a month in which renewing still keeps the coupon price | `7` |
| `KID_FREE_PLAN` | `on` switches the Kid free tier on (default OFF: nothing changes until you do) | `on` |
| `KID_FREE_SECONDS` | free play per day without the Kid plan | `600` (10 minutes) |
| `KID_FREE_MODES` | topics open without the Kid plan (ids of the Bolo topic chips) | `alpha,abclv,numg` |

**Secret coupon.** Choose a long random code (at least 10 characters; it is the only thing between a stranger and the discount, and every wrong guess costs him one of ~10 requests a minute). The student opens the price box (menu *Videos unlock karo* / *Jonaki Plus* / the Parent card of Kid mode), types the code and presses *Lagao*: the price shows Rs 119. The server decides every amount; the browser never sends one. The first `COUPON_MAX` people get it: a slot is **held for one hour** while the person pays, counted when the payment is confirmed. A person who used the coupon **keeps Rs 119 on every renewal** as long as he renews without a gap longer than `COUPON_GRACE_DAYS`; after a longer gap the price is the list price again and the code does not work for him any more. The coupon works on both plans (the same person on both plans uses one slot). The code itself is never stored: Firestore only holds a hash (`coupons/<hash>`, `couponUsers/<uid>`). A refund does not give the slot back (so refund-and-buy-again can not be used to collect slots). To stop the coupon, empty `COUPON_CODE`; people who already used it keep their price.

**Referral and coupon together:** the referrer's reward is the fixed `REF_AMOUNT_RUPEES` (Rs 50) on every payment, with or without the coupon (never more than 60% of the payment). At the coupon price you keep Rs 119 - 50 = Rs 69 before Razorpay's fee.

**Kid free tier** (public/kidplan.js, kidplan-core.js, `/api/kidplan`). When `KID_FREE_PLAN=on`, a Kid account without the Kid plan gets `KID_FREE_SECONDS` of play per IST day (counted on the server from the child's device, `dailyUsage/k_<uid>_<day>`) and only the topics in `KID_FREE_MODES`; the other topic chips show a lock and open a friendly card. When the day's time is used, every topic shows "Aaj ka free time poora hua". The child sees no price and no pay button: the parent buys the Kid plan inside **Parent ke liye** (the button is off until the parent PIN is entered, if one is set). The Kid plan opens every topic and removes the daily free limit. Admins are never limited. The games run in the browser, so this is a soft paywall: it stops an ordinary child, it is not a vault; if the server can not be reached the games keep working (they work offline today).

**The Kid plan is bought for the account that is logged in on the device.** Buy it inside *Parent ke liye* on the child's device (the same Google account). Buying it from a parent's own phone through a linked code is not built yet.

**Going live in this order:** 1) set the variables above in Render, 2) deploy and make one test payment with Razorpay test keys on each plan and with the coupon, 3) when you are ready to charge for Kid mode set `KID_FREE_PLAN=on`. Existing Kid users are not locked before that.

## Referral
A student shares a referral code; when the friend pays, the referrer earns a **fixed** reward (not a percentage). The owner pays it by UPI, by hand.

**Render variables** (all optional): `PAY_AMOUNT_RUPEES=109` and `PAY_DAYS=30` for the Rs 109 per month plan; `REF_AMOUNT_RUPEES` (reward, default 50; `0` switches referral off); `REF_MODE` (`every` = the reward comes on every payment of the friend, the default; `first` = only the first); `REF_HOLD_DAYS` (days a reward waits before it can be paid out, default 0). The reward can never be more than 60% of the payment.

**Flow**
1. Menu > **Refer karo**: the student gets an 8-character code and a link `/?ref=CODE` (WhatsApp share button).
2. The friend opens the link (the code is kept and applied after login) or types the code on the same screen, before paying. The code can not be changed after the first reward, and your own code is refused.
3. The friend pays (verify or webhook): in the same transaction `commissions/<payment id>` is written for the referrer. One payment = one reward, even if the payment is reported twice.
4. The referrer saves his UPI ID and presses **Paisa maango**: the ready rewards are frozen and he gets a **payout code** (6 digits, valid 24 hours) to send you on WhatsApp.
5. You (an admin, the same emails as `MV_ADMIN_EMAILS`) open **Refer karo**, type the payout code in the **Payout (sirf admin)** box and press **Dekho**: you see the name, the UPI ID saved by the student (pay THAT ID, not the number the WhatsApp came from) and the amount. Pay by UPI, then press **Pay kar diya**. The rewards become `paid`, the code stops working, a record is written in `payouts/`.

**Refunds:** a full refund voids the reward of that payment. If it was already paid out, the amount becomes the referrer's `debt` and is taken off his next payout. If a refund changes the amount after you opened the code, **Pay kar diya** is refused ("Amount badal gaya"): press **Dekho** again.

**Why a separate payout code:** the referral code is shared with friends, so it is not secret. Only the student can see his own payout code, and it is tied to the UPI ID saved in his account. Changing the UPI ID cancels an open payout code.

**Collections** (written by the server only; the Firestore rules give a browser no access, so no rules deploy is needed): `referrers/<uid>`, `referralCodes/<CODE>`, `referredBy/<uid>`, `commissions/<payment id>`, `claimCodes/<6 digits>`, `payouts/<id>`.

**Set once:** in `public/referral.js` fill `OWNER_WA` with your WhatsApp number (country code, no `+`, e.g. `919876543210`) so the **WhatsApp par bhejo** button under a payout code opens your chat. Empty = the code is only shown.

**Tax / GST:** commission paid to individuals can bring TDS or GST questions. Ask your CA.

## Going live
Turn Test Mode off in Razorpay, make Live keys, replace the two Render variables. No code change. Try a Rs 1 live payment first.

## Safety rules kept in the code
- The amount and days come from server env, never from the browser.
- A payment is accepted only with a valid signature AND an order made by this server for this same student AND status `paid`.
- `payments/<payment id>` is written together with the subscription in one transaction: the same payment can never add days twice.
- Firestore rules are unchanged: students cannot write `subscriptions` or `payments`.
- The webhook checks the signature of the raw request body (HMAC SHA256 with the webhook secret) before it reads anything else. The student is taken from the order Razorpay itself returns, never from the event body.
- The browser and the webhook can both report the same payment: whichever comes second changes nothing.
- A confirmed-but-not-yet-unlocked payment (tab closed, bad network) is saved in the browser and confirmed again at the next app start.


## Jonaki plans: Lite, Pro, Pro Max, Ultra Pro Max (monthly or yearly)

All three paid plans are bought with Razorpay. The browser only names a `tier` (`pro`, `promax`, `ultra`) and a `period` (`monthly`, `yearly`); the server decides the price and the days
(monthly = 30 days, yearly = 365 days). No tier given = Pro monthly. The tier is written to `subscriptions/<uid>.tier` together with `until`.

| Render variable | Default (rupees) |
|---|---|
| `PAY_PRO_MONTHLY_RUPEES` / `PAY_PRO_YEARLY_RUPEES` | 199 / 1990 |
| `PAY_PROMAX_MONTHLY_RUPEES` / `PAY_PROMAX_YEARLY_RUPEES` | 499 / 4990 |
| `PAY_ULTRA_MONTHLY_RUPEES` / `PAY_ULTRA_YEARLY_RUPEES` | 999 / 9990 |

Yearly is 10 months' price (about 17% off). `PAY_AMOUNT_RUPEES` no longer sets the Classes price (the Kid plan still uses `PAY_KID_AMOUNT_RUPEES` and `PAY_DAYS`).

- Pro = everything of Pro Max except Mentor; Pro Max = the former Pro; Ultra Pro Max = the former Pro Max (unlimited own AI keys and the extras).
- A lower plan can not be bought while a higher one is running (409 `higher_plan`). An upgrade starts today: the days left of the lower plan are not carried over.
- A late payment for a lower plan (webhook) never takes a running higher plan away: its days are added and the tier stays.
- The secret coupon (`COUPON_CODE`, `COUPON_RUPEES`) works for the Kid plan and Jonaki Pro monthly only. Set `COUPON_RUPEES` to the price you want Pro monthly to cost with the code. Optional `COUPON_PROMAX_RUPEES` (e.g. `269`) gives the same code a price on **Pro Max monthly**; empty = no coupon on Pro Max. Pro and Pro Max keep separate coupon records and renewal prices (`couponUsers.prices.videos` and `.videos_promax`); one person still uses one coupon place.
- Admin "Set plan" can set Pro, Pro Max or Ultra Pro Max. A subscription with no tier counts as Pro.
