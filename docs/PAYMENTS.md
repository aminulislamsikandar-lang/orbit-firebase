# Razorpay payments (Orbit)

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
